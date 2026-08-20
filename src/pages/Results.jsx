import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getQuizForRole, CATEGORIES, KPI_TARGET } from "../data/quizzes";
import { getRole } from "../data/jobs";
import LinkButton from "../components/LinkButton";
import { Card, Chip, ProgressBar } from "../components/ui";

export function bandFor(pct) {
  if (pct >= KPI_TARGET) return { label: "Strong", tone: "green", emoji: "💪" };
  if (pct >= 60) return { label: "On track", tone: "gold", emoji: "🙂" };
  return { label: "Needs focus", tone: "red", emoji: "🌱" };
}

export default function Results() {
  const { currentEmployee } = useApp();
  if (!currentEmployee) return <Navigate to="/" replace />;
  const { quiz } = currentEmployee;
  if (quiz.status !== "completed" && quiz.status !== "timed_out") {
    return <Navigate to="/quiz" replace />;
  }

  const role = getRole(currentEmployee.roleId);
  const questions = getQuizForRole(currentEmployee.roleId);
  const byId = Object.fromEntries(questions.map((q) => [q.id, q]));
  const pct = quiz.total > 0 ? Math.round((quiz.score / quiz.total) * 100) : 0;
  const overall = bandFor(pct);
  const wrong = quiz.answers.filter((a) => !a.correct);

  const categories = Object.entries(quiz.categoryScores).map(([cat, s]) => {
    const catPct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
    return { cat, ...s, pct: catPct, band: bandFor(catPct) };
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Chip tone="gold">Step 2 · Results & KPI</Chip>
      <h1 className="mt-3 text-2xl font-extrabold text-navy-800 sm:text-3xl">
        {overall.emoji} Nice work, {currentEmployee.name.split(" ")[0]} — here&apos;s
        your readiness map
      </h1>
      {quiz.status === "timed_out" && (
        <p className="mt-2 text-sm font-bold text-rose-600" role="status">
          ⏱ Time ran out, so the quiz was submitted automatically. Unanswered
          questions count as incorrect.
        </p>
      )}

      {/* Score summary */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card className="text-center">
          <p className="text-4xl font-extrabold text-teal-600">
            {quiz.score}
            <span className="text-xl text-navy-300">/{quiz.total}</span>
          </p>
          <p className="mt-1 text-xs font-bold text-navy-400 uppercase">
            Correct answers
          </p>
        </Card>
        <Card className="text-center">
          <p className="text-4xl font-extrabold text-teal-600">{pct}%</p>
          <p className="mt-1 text-xs font-bold text-navy-400 uppercase">
            Readiness score
          </p>
        </Card>
        <Card className="text-center">
          <Chip tone={overall.tone} className="text-sm">
            {overall.label}
          </Chip>
          <p className="mt-2 text-xs font-bold text-navy-400 uppercase">
            Overall band · target {KPI_TARGET}%
          </p>
        </Card>
      </div>

      {/* KPI per category */}
      <section className="mt-10" aria-labelledby="kpi-heading">
        <h2 id="kpi-heading" className="text-xl font-extrabold text-navy-800">
          Your KPIs as {role.title}
        </h2>
        <p className="mt-1 text-sm font-medium text-navy-500">
          Each area is measured against the onboarding target of {KPI_TARGET}%.
          These KPIs feed straight into your personal learning path.
        </p>
        <ul className="mt-5 space-y-3">
          {categories.map(({ cat, correct, total, pct: catPct, band }) => (
            <Card as="li" key={cat}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-navy-800">{CATEGORIES[cat]}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-navy-500">
                    {correct}/{total} · {catPct}%
                  </span>
                  <Chip tone={band.tone}>{band.label}</Chip>
                </div>
              </div>
              <div className="mt-3">
                <ProgressBar
                  value={catPct}
                  max={100}
                  tone={band.tone === "red" ? "red" : band.tone === "gold" ? "gold" : "green"}
                  label={`${CATEGORIES[cat]} score ${catPct} percent`}
                />
              </div>
            </Card>
          ))}
        </ul>
      </section>

      {/* Review wrong answers */}
      <section className="mt-10" aria-labelledby="review-heading">
        <h2 id="review-heading" className="text-xl font-extrabold text-navy-800">
          {wrong.length === 0
            ? "Perfect score — nothing to review! 🏆"
            : `Let's review the ${wrong.length} you missed`}
        </h2>
        {wrong.length > 0 && (
          <ul className="mt-5 space-y-4">
            {wrong.map((a) => {
              const q = byId[a.questionId];
              if (!q) return null;
              return (
                <Card as="li" key={a.questionId}>
                  <Chip tone="teal">{CATEGORIES[q.category]}</Chip>
                  <h3 className="mt-2 font-bold text-navy-800">{q.question}</h3>
                  <div className="mt-3 space-y-2 text-sm font-semibold">
                    <p className="rounded-2xl bg-rose-50 px-4 py-2.5 text-rose-700">
                      ✗ Your answer:{" "}
                      {a.selected === null ? "Not answered" : q.options[a.selected]}
                    </p>
                    <p className="rounded-2xl bg-emerald-50 px-4 py-2.5 text-emerald-700">
                      ✓ Correct answer: {q.options[q.answerIndex]}
                    </p>
                  </div>
                  <p className="mt-3 rounded-2xl bg-mint-100 px-4 py-3 text-sm font-medium text-navy-600">
                    💡 {q.explanation}
                  </p>
                </Card>
              );
            })}
          </ul>
        )}
      </section>

      <div className="mt-10 rounded-3xl bg-navy-700 p-6 text-center shadow-lift sm:p-8">
        <h2 className="text-xl font-extrabold text-white">
          Ready for Step 3? 🚀
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm font-medium text-white/80">
          Your learning path is ready — matched to the areas above, with
          resources, certifications, and the right people to reach out to.
        </p>
        <LinkButton to="/learning" variant="gold" className="mt-5">
          Open my learning path →
        </LinkButton>
      </div>
    </div>
  );
}
