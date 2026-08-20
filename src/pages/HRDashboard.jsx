import { useState } from "react";
import { useApp } from "../context/AppContext";
import { getRole } from "../data/jobs";
import { CATEGORIES, KPI_TARGET } from "../data/quizzes";
import { bandFor } from "./Results";
import { Card, Chip, ProgressBar } from "../components/ui";

function fmtDate(iso) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function quizChip(quiz) {
  if (quiz.status === "completed") return <Chip tone="green">✓ Completed</Chip>;
  if (quiz.status === "timed_out") return <Chip tone="gold">⏱ Timed out</Chip>;
  if (quiz.status === "in_progress") return <Chip tone="teal">In progress</Chip>;
  return <Chip tone="navy">Not started</Chip>;
}

export default function HRDashboard() {
  const { employees } = useApp();
  const [openId, setOpenId] = useState(null);

  const done = employees.filter((e) => e.onboarding.completed).length;
  const quizDone = employees.filter(
    (e) => e.quiz.status === "completed" || e.quiz.status === "timed_out"
  );
  const avgScore =
    quizDone.length > 0
      ? Math.round(
          quizDone.reduce((sum, e) => sum + (e.quiz.score / e.quiz.total) * 100, 0) /
            quizDone.length
        )
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Chip tone="gold">HR View</Chip>
      <h1 className="mt-3 text-2xl font-extrabold text-navy-800 sm:text-3xl">
        New employee onboarding dashboard
      </h1>
      <p className="mt-2 max-w-2xl text-sm font-medium text-navy-500">
        Track every new hire&apos;s onboarding journey — material completion,
        quiz scores, KPI bands, and the actions they&apos;ve taken so far.
      </p>

      {/* Summary stats */}
      <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="text-center">
          <dd className="text-3xl font-extrabold text-teal-600">{employees.length}</dd>
          <dt className="mt-1 text-xs font-bold text-navy-400 uppercase">New hires</dt>
        </Card>
        <Card className="text-center">
          <dd className="text-3xl font-extrabold text-teal-600">{done}</dd>
          <dt className="mt-1 text-xs font-bold text-navy-400 uppercase">
            Finished material
          </dt>
        </Card>
        <Card className="text-center">
          <dd className="text-3xl font-extrabold text-teal-600">{quizDone.length}</dd>
          <dt className="mt-1 text-xs font-bold text-navy-400 uppercase">Took the quiz</dt>
        </Card>
        <Card className="text-center">
          <dd className="text-3xl font-extrabold text-teal-600">
            {avgScore === null ? "—" : `${avgScore}%`}
          </dd>
          <dt className="mt-1 text-xs font-bold text-navy-400 uppercase">Avg. score</dt>
        </Card>
      </dl>

      {/* Employee list */}
      {employees.length === 0 ? (
        <Card className="mt-8 py-14 text-center">
          <p className="text-4xl" aria-hidden="true">
            🗂️
          </p>
          <h2 className="mt-3 text-lg font-extrabold text-navy-800">
            No new employees yet
          </h2>
          <p className="mx-auto mt-1 max-w-sm text-sm font-medium text-navy-500">
            When a new hire registers in the New Employee view, their journey
            will show up here automatically.
          </p>
        </Card>
      ) : (
        <ul className="mt-8 space-y-4">
          {employees.map((emp) => {
            const role = getRole(emp.roleId);
            const isOpen = openId === emp.id;
            const hasResult =
              emp.quiz.status === "completed" || emp.quiz.status === "timed_out";
            const pct = hasResult
              ? Math.round((emp.quiz.score / emp.quiz.total) * 100)
              : null;
            return (
              <Card as="li" key={emp.id} className="p-0">
                <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-100 text-base font-black text-gold-700"
                    >
                      {emp.name
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")
                        .toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate font-extrabold text-navy-800">{emp.name}</h2>
                      <p className="truncate text-xs font-semibold text-navy-400">
                        {role.title} · joined {fmtDate(emp.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {emp.onboarding.completed ? (
                      <Chip tone="green">✓ Onboarded</Chip>
                    ) : (
                      <Chip tone="navy">Onboarding…</Chip>
                    )}
                    {quizChip(emp.quiz)}
                    {pct !== null && (
                      <Chip tone={bandFor(pct).tone}>
                        {emp.quiz.score}/{emp.quiz.total} · {pct}%
                      </Chip>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : emp.id)}
                    aria-expanded={isOpen}
                    className="min-h-10 shrink-0 rounded-full bg-mint-100 px-4 text-xs font-bold text-navy-600 transition duration-150 hover:bg-mint-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
                  >
                    {isOpen ? "Hide details ↑" : "View details ↓"}
                  </button>
                </div>

                {isOpen && (
                  <div className="grid gap-6 border-t-0 bg-mint-50 p-6 sm:grid-cols-2">
                    <section aria-label={`KPI breakdown for ${emp.name}`}>
                      <h3 className="text-xs font-black tracking-wide text-gold-600 uppercase">
                        KPI breakdown (target {KPI_TARGET}%)
                      </h3>
                      {hasResult ? (
                        <ul className="mt-3 space-y-3">
                          {Object.entries(emp.quiz.categoryScores).map(([cat, s]) => {
                            const catPct =
                              s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
                            const band = bandFor(catPct);
                            return (
                              <li key={cat}>
                                <div className="flex items-center justify-between gap-2 text-xs font-bold text-navy-600">
                                  <span>{CATEGORIES[cat]}</span>
                                  <span>
                                    {catPct}% · {band.label}
                                  </span>
                                </div>
                                <div className="mt-1">
                                  <ProgressBar
                                    value={catPct}
                                    max={100}
                                    tone={
                                      band.tone === "red"
                                        ? "red"
                                        : band.tone === "gold"
                                          ? "gold"
                                          : "green"
                                    }
                                    label={`${CATEGORIES[cat]} ${catPct} percent`}
                                  />
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <p className="mt-3 text-sm font-medium text-navy-400">
                          No quiz results yet.
                        </p>
                      )}
                    </section>

                    <section aria-label={`Action history for ${emp.name}`}>
                      <h3 className="text-xs font-black tracking-wide text-gold-600 uppercase">
                        Actions taken
                      </h3>
                      <ol className="mt-3 space-y-2.5">
                        {[...emp.actions].reverse().map((a, i) => (
                          <li key={`${a.at}-${i}`} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 size-2 shrink-0 rounded-full bg-teal-400"
                            />
                            <div>
                              <p className="text-sm font-semibold text-navy-700">{a.label}</p>
                              <p className="text-xs font-medium text-navy-400">
                                {fmtDate(a.at)}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </section>
                  </div>
                )}
              </Card>
            );
          })}
        </ul>
      )}
    </div>
  );
}
