import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getQuizForRole, QUIZ_TIME_SECONDS, CATEGORIES } from "../data/quizzes";
import { getRole } from "../data/jobs";
import { Button, Card, Chip, ProgressBar } from "../components/ui";

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function Quiz() {
  const { currentEmployee, updateEmployee, logAction } = useApp();
  const navigate = useNavigate();

  const questions = useMemo(
    () => (currentEmployee ? getQuizForRole(currentEmployee.roleId) : []),
    [currentEmployee]
  );

  const [phase, setPhase] = useState("intro"); // intro | running
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // questionId -> selectedIndex
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME_SECONDS);
  const questionRef = useRef(null);
  const submittedRef = useRef(false);

  const submitQuiz = useCallback(
    (finalAnswers, timedOut) => {
      if (submittedRef.current || !currentEmployee) return;
      submittedRef.current = true;

      const categoryScores = {};
      let score = 0;
      const detail = questions.map((q) => {
        const selected = finalAnswers[q.id] ?? null;
        const correct = selected === q.answerIndex;
        if (correct) score += 1;
        if (!categoryScores[q.category]) {
          categoryScores[q.category] = { correct: 0, total: 0 };
        }
        categoryScores[q.category].total += 1;
        if (correct) categoryScores[q.category].correct += 1;
        return { questionId: q.id, selected, correct };
      });

      const timeTakenSec = QUIZ_TIME_SECONDS - timeLeft;
      updateEmployee(currentEmployee.id, (emp) => ({
        ...emp,
        quiz: {
          ...emp.quiz,
          status: timedOut ? "timed_out" : "completed",
          score,
          total: questions.length,
          categoryScores,
          answers: detail,
          completedAt: new Date().toISOString(),
          timeTakenSec,
        },
      }));
      logAction(
        currentEmployee.id,
        "quiz_completed",
        timedOut
          ? `Quiz ended by timer — scored ${score}/${questions.length}`
          : `Completed quiz — scored ${score}/${questions.length}`
      );
      navigate("/results");
    },
    [currentEmployee, questions, timeLeft, updateEmployee, logAction, navigate]
  );

  // countdown
  useEffect(() => {
    if (phase !== "running") return undefined;
    if (timeLeft <= 0) {
      submitQuiz(answers, true);
      return undefined;
    }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft, answers, submitQuiz]);

  // focus question heading on change
  useEffect(() => {
    if (phase === "running" && questionRef.current) questionRef.current.focus();
  }, [phase, index]);

  if (!currentEmployee) return <Navigate to="/" replace />;
  if (
    currentEmployee.quiz.status === "completed" ||
    currentEmployee.quiz.status === "timed_out"
  ) {
    return <Navigate to="/results" replace />;
  }

  const role = getRole(currentEmployee.roleId);

  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <Card className="sm:p-8">
          <Chip tone="gold">Step 2 · Readiness Quiz</Chip>
          <h1 className="mt-3 text-2xl font-extrabold text-navy-800 sm:text-3xl">
            Ready to show what you know?
          </h1>
          <p className="mt-3 font-medium text-navy-500">
            This short quiz is tailored to your role as{" "}
            <strong className="text-navy-700">{role.title}</strong>. It is not a
            pass-or-fail test — it helps us build your personal learning path.
          </p>
          <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-mint-100 p-4">
              <dd className="text-xl font-extrabold text-teal-600">
                {questions.length}
              </dd>
              <dt className="text-xs font-bold text-navy-400">Questions</dt>
            </div>
            <div className="rounded-2xl bg-mint-100 p-4">
              <dd className="text-xl font-extrabold text-teal-600">
                {Math.round(QUIZ_TIME_SECONDS / 60)} min
              </dd>
              <dt className="text-xs font-bold text-navy-400">Time limit</dt>
            </div>
            <div className="rounded-2xl bg-mint-100 p-4">
              <dd className="text-xl font-extrabold text-teal-600">
                {new Set(questions.map((q) => q.category)).size}
              </dd>
              <dt className="text-xs font-bold text-navy-400">Skill areas</dt>
            </div>
          </dl>
          <ul className="mt-6 space-y-2 text-sm font-medium text-navy-500">
            <li>⏱️ When the timer runs out, the quiz submits automatically.</li>
            <li>🧭 You can move back and forth between questions.</li>
            <li>💡 After finishing you&apos;ll see correct answers and your KPI map.</li>
          </ul>
          <Button
            variant="gold"
            className="mt-8 w-full"
            onClick={() => {
              logAction(currentEmployee.id, "quiz_started", "Started the readiness quiz");
              setPhase("running");
            }}
          >
            Start the quiz ⏱️
          </Button>
        </Card>
      </div>
    );
  }

  const q = questions[index];
  const answered = Object.keys(answers).length;
  const isLast = index === questions.length - 1;
  const lowTime = timeLeft <= 60;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-navy-400">
            Question {index + 1} of {questions.length} · {answered} answered
          </p>
          <div className="mt-2">
            <ProgressBar
              value={index + 1}
              max={questions.length}
              tone="teal"
              label={`Question ${index + 1} of ${questions.length}`}
            />
          </div>
        </div>
        <div
          role="timer"
          aria-live={lowTime ? "assertive" : "off"}
          aria-label={`Time remaining ${formatTime(timeLeft)}`}
          className={`shrink-0 rounded-2xl px-4 py-2 text-lg font-extrabold tabular-nums shadow-soft ${
            lowTime ? "bg-rose-100 text-rose-700" : "bg-white text-navy-700"
          }`}
        >
          ⏱ {formatTime(timeLeft)}
        </div>
      </div>

      <Card className="mt-6 sm:p-8">
        <Chip tone="teal">{CATEGORIES[q.category]}</Chip>
        <h1
          ref={questionRef}
          tabIndex={-1}
          className="mt-3 text-lg font-extrabold text-navy-800 outline-none sm:text-xl"
        >
          {q.question}
        </h1>
        <fieldset className="mt-5">
          <legend className="sr-only">Choose one answer</legend>
          <div className="space-y-3">
            {q.options.map((opt, i) => {
              const selected = answers[q.id] === i;
              return (
                <label
                  key={opt}
                  className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition duration-150 ${
                    selected
                      ? "bg-navy-700 text-white shadow-lift"
                      : "bg-mint-100 text-navy-700 hover:bg-mint-200"
                  } has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal-500`}
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={selected}
                    onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-black ${
                      selected ? "bg-gold-400 text-navy-800" : "bg-white text-navy-400"
                    }`}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </label>
              );
            })}
          </div>
        </fieldset>
      </Card>

      <div className="mt-6 flex items-center justify-between gap-3">
        <Button
          variant="soft"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
        >
          ← Back
        </Button>
        {isLast ? (
          <Button variant="gold" onClick={() => submitQuiz(answers, false)}>
            Finish & see my results 🎯
          </Button>
        ) : (
          <Button variant="primary" onClick={() => setIndex((i) => i + 1)}>
            Next →
          </Button>
        )}
      </div>
    </div>
  );
}
