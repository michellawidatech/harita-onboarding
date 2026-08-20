import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { COMPANY } from "../data/company";
import { getRole } from "../data/jobs";
import { Button, Card, Chip, ProgressBar } from "../components/ui";

export default function Onboarding() {
  const { currentEmployee, updateEmployee, logAction } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const headingRef = useRef(null);

  useEffect(() => {
    if (headingRef.current) headingRef.current.focus();
    window.scrollTo({ top: 0 });
  }, [step]);

  if (!currentEmployee) return <Navigate to="/" replace />;
  const role = getRole(currentEmployee.roleId);

  const sections = [
    { key: "story", label: "Our Story" },
    { key: "values", label: "Our Values" },
    { key: "rules", label: "Rules & Safety" },
    { key: "role", label: "Your Role" },
  ];
  const isLast = step === sections.length - 1;

  function finishOnboarding() {
    updateEmployee(currentEmployee.id, (emp) => ({
      ...emp,
      onboarding: { completed: true, completedAt: new Date().toISOString() },
    }));
    logAction(currentEmployee.id, "onboarding_completed", "Completed onboarding material");
    navigate("/quiz");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Stepper */}
      <nav aria-label="Onboarding sections">
        <ol className="flex flex-wrap items-center gap-2">
          {sections.map((s, i) => (
            <li key={s.key}>
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-bold transition duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500 sm:text-sm ${
                  i === step
                    ? "bg-navy-700 text-white shadow-soft"
                    : i < step
                      ? "bg-gold-200 text-gold-800 hover:bg-gold-300"
                      : "bg-white text-navy-400 shadow-soft hover:text-navy-600"
                }`}
              >
                {i < step ? "✓ " : ""}
                {s.label}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-4">
        <ProgressBar
          value={step + 1}
          max={sections.length}
          tone="gold"
          label={`Section ${step + 1} of ${sections.length}`}
        />
      </div>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-8 text-2xl font-extrabold text-navy-800 outline-none sm:text-3xl"
      >
        {sections[step].label}
      </h1>

      {step === 0 && <StorySection />}
      {step === 1 && <ValuesSection />}
      {step === 2 && <RulesSection />}
      {step === 3 && <RoleSection role={role} />}

      <div className="mt-10 flex items-center justify-between gap-3">
        <Button
          variant="soft"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
        >
          ← Back
        </Button>
        {isLast ? (
          <Button variant="gold" onClick={finishOnboarding}>
            I&apos;m ready — take the quiz 📝
          </Button>
        ) : (
          <Button variant="primary" onClick={() => setStep((s) => s + 1)}>
            Continue →
          </Button>
        )}
      </div>
    </div>
  );
}

function StorySection() {
  return (
    <div className="mt-5 space-y-4">
      {COMPANY.about.map((p) => (
        <p key={p.slice(0, 32)} className="font-medium leading-relaxed text-navy-600">
          {p}
        </p>
      ))}
      <dl className="grid gap-4 pt-2 sm:grid-cols-3">
        {COMPANY.stats.map((stat) => (
          <Card key={stat.label} className="text-center">
            <dt className="order-2 mt-1 block text-xs font-bold text-navy-400 uppercase">
              {stat.label}
            </dt>
            <dd className="text-2xl font-extrabold text-teal-600">{stat.value}</dd>
          </Card>
        ))}
      </dl>
      <Card className="bg-navy-700 text-white">
        <h2 className="font-extrabold text-gold-300">Vision</h2>
        <p className="mt-1 text-sm font-medium text-white/85">{COMPANY.vision}</p>
        <h2 className="mt-4 font-extrabold text-gold-300">Mission</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm font-medium text-white/85">
          {COMPANY.mission.map((m) => (
            <li key={m.slice(0, 32)}>{m}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function ValuesSection() {
  return (
    <div className="mt-5">
      <p className="font-medium text-navy-600">{COMPANY.valuesIntro}</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {COMPANY.values.map((v) => (
          <Card as="li" key={v.name}>
            <span className="text-2xl" aria-hidden="true">
              {v.icon}
            </span>
            <h2 className="mt-2 font-extrabold text-navy-800">{v.name}</h2>
            <p className="mt-1 text-sm font-medium text-navy-500">{v.desc}</p>
          </Card>
        ))}
      </ul>
    </div>
  );
}

function RulesSection() {
  return (
    <div className="mt-5">
      <p className="font-medium text-navy-600">{COMPANY.rulesIntro}</p>
      <ul className="mt-5 space-y-3">
        {COMPANY.rules.map((r, i) => (
          <Card as="li" key={r.title} className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gold-100 text-lg font-black text-gold-700"
            >
              {i + 1}
            </span>
            <div>
              <h2 className="font-bold text-navy-800">{r.title}</h2>
              <p className="mt-0.5 text-sm font-medium text-navy-500">{r.desc}</p>
            </div>
          </Card>
        ))}
      </ul>
    </div>
  );
}

function RoleSection({ role }) {
  return (
    <div className="mt-5 space-y-5">
      <Card>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-extrabold text-navy-800">{role.title}</h2>
          <Chip tone="teal">{role.type}</Chip>
          <Chip tone="gold">{role.dept}</Chip>
          <Chip tone="navy">📍 {role.location}</Chip>
        </div>
        <p className="mt-3 text-sm font-medium text-navy-500">{role.summary}</p>
      </Card>
      <Card>
        <h2 className="font-extrabold text-navy-800">What you&apos;ll be doing</h2>
        <ul className="mt-3 space-y-2">
          {role.responsibilities.map((item) => (
            <li key={item.slice(0, 40)} className="flex items-start gap-2.5 text-sm font-medium text-navy-600">
              <span aria-hidden="true" className="mt-0.5 text-teal-500">
                ●
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="font-extrabold text-navy-800">What success looks like</h2>
        <ul className="mt-3 space-y-2">
          {role.successLooksLike.map((item) => (
            <li key={item.slice(0, 40)} className="flex items-start gap-2.5 text-sm font-medium text-navy-600">
              <span aria-hidden="true" className="mt-0.5 text-gold-500">
                ★
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
