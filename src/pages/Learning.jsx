import { useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { CATEGORIES, KPI_TARGET } from "../data/quizzes";
import { getLearningPlan } from "../data/learning";
import { getRole } from "../data/jobs";
import { bandFor } from "./Results";
import LinkButton from "../components/LinkButton";
import { Card, Chip } from "../components/ui";

export default function Learning() {
  const { currentEmployee, updateEmployee, logAction } = useApp();
  const visitLoggedRef = useRef(false);

  useEffect(() => {
    if (!currentEmployee || visitLoggedRef.current) return;
    const visited = currentEmployee.actions.some((a) => a.type === "learning_visited");
    if (!visited) {
      visitLoggedRef.current = true;
      logAction(currentEmployee.id, "learning_visited", "Opened the learning path");
    }
  }, [currentEmployee, logAction]);

  if (!currentEmployee) return <Navigate to="/" replace />;
  const { quiz } = currentEmployee;
  if (quiz.status !== "completed" && quiz.status !== "timed_out") {
    return <Navigate to="/quiz" replace />;
  }

  const role = getRole(currentEmployee.roleId);
  const plan = getLearningPlan(currentEmployee.roleId);
  const planned = new Set(currentEmployee.learningPlan ?? []);

  const categories = Object.entries(quiz.categoryScores)
    .map(([cat, s]) => {
      const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
      return { cat, pct, band: bandFor(pct) };
    })
    .sort((a, b) => a.pct - b.pct);

  const focus = categories.filter((c) => c.pct < KPI_TARGET);

  function togglePlan(item, cat) {
    const key = item.id;
    updateEmployee(currentEmployee.id, (emp) => {
      const current = new Set(emp.learningPlan ?? []);
      if (current.has(key)) current.delete(key);
      else current.add(key);
      return { ...emp, learningPlan: [...current] };
    });
    if (!planned.has(key)) {
      logAction(
        currentEmployee.id,
        "learning_added",
        `Added to plan: ${item.title} (${CATEGORIES[cat]})`
      );
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Chip tone="gold">Step 3 · Learning Path</Chip>
      <h1 className="mt-3 text-2xl font-extrabold text-navy-800 sm:text-3xl">
        Your personal growth plan 🌱
      </h1>
      <p className="mt-2 max-w-2xl text-sm font-medium text-navy-500">
        Based on your quiz, we&apos;ve sorted your skill areas from &quot;needs
        focus&quot; to &quot;strong&quot;. Start at the top — each area lists
        resources, certifications, and the best people at Harita Nickel to
        learn from.
      </p>

      {focus.length === 0 && (
        <Card className="mt-6 bg-emerald-50">
          <p className="font-bold text-emerald-800">
            🏆 You hit the {KPI_TARGET}% target in every area! The resources
            below are still great for going from strong to expert.
          </p>
        </Card>
      )}

      <div className="mt-8 space-y-6">
        {categories.map(({ cat, pct, band }) => {
          const catPlan = plan[cat];
          if (!catPlan) return null;
          return (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <Card className="sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 id={`cat-${cat}`} className="text-lg font-extrabold text-navy-800">
                    {CATEGORIES[cat]}
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-navy-400">{pct}%</span>
                    <Chip tone={band.tone}>
                      {band.emoji} {band.label}
                    </Chip>
                  </div>
                </div>
                <p className="mt-2 text-sm font-medium text-navy-500">{catPlan.advice}</p>

                <h3 className="mt-5 text-xs font-black tracking-wide text-gold-600 uppercase">
                  📚 Resources
                </h3>
                <ul className="mt-2 space-y-2">
                  {catPlan.resources.map((r) => {
                    const isPlanned = planned.has(r.id);
                    return (
                      <li
                        key={r.id}
                        className="flex flex-col gap-2 rounded-2xl bg-mint-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="text-sm font-bold text-navy-800">{r.title}</p>
                          <p className="text-xs font-semibold text-navy-400">
                            {r.type} · {r.duration}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => togglePlan(r, cat)}
                          aria-pressed={isPlanned}
                          className={`min-h-9 shrink-0 rounded-full px-4 text-xs font-bold transition duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500 active:scale-[0.96] ${
                            isPlanned
                              ? "bg-emerald-500 text-white"
                              : "bg-white text-teal-600 shadow-soft hover:bg-teal-50"
                          }`}
                        >
                          {isPlanned ? "✓ In my plan" : "+ Add to plan"}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {catPlan.certifications.length > 0 && (
                  <>
                    <h3 className="mt-5 text-xs font-black tracking-wide text-gold-600 uppercase">
                      🎓 Certifications
                    </h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {catPlan.certifications.map((c) => (
                        <li key={c}>
                          <Chip tone="teal">{c}</Chip>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <h3 className="mt-5 text-xs font-black tracking-wide text-gold-600 uppercase">
                  🤝 People to reach out to
                </h3>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {catPlan.contacts.map((p) => (
                    <li
                      key={p.name}
                      className="flex items-center gap-3 rounded-2xl bg-mint-100 px-4 py-3"
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-700 text-sm font-black text-gold-300"
                      >
                        {p.name
                          .split(" ")
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-navy-800">{p.name}</p>
                        <p className="truncate text-xs font-semibold text-navy-400">
                          {p.title} · {p.channel}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <p className="text-sm font-medium text-navy-500">
          You&apos;ve completed all three onboarding steps —{" "}
          <strong>selamat bergabung!</strong> 🎉
        </p>
        <LinkButton to="/results" variant="soft" className="mt-4">
          ← Back to my results
        </LinkButton>
      </div>
    </div>
  );
}
