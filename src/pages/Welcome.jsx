import { Link, Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getRole } from "../data/jobs";
import { COMPANY } from "../data/company";
import { Card, Chip } from "../components/ui";

const steps = [
  {
    icon: "🏭",
    title: "Get to know Harita Nickel",
    desc: "Our story, operations on Obi Island, values, and the rules that keep everyone safe.",
  },
  {
    icon: "📝",
    title: "Take your readiness quiz",
    desc: "A short, role-tailored quiz that shows what you already know and where to grow.",
  },
  {
    icon: "🚀",
    title: "Follow your learning path",
    desc: "Personal recommendations: resources, certifications, and people to reach out to.",
  },
];

export default function Welcome() {
  const { currentEmployee } = useApp();
  if (!currentEmployee) return <Navigate to="/" replace />;
  const role = getRole(currentEmployee.roleId);

  return (
    <div>
      <section className="bg-gold-400">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Chip tone="navy" className="bg-navy-700 text-gold-200">
            {role.title} · {role.location}
          </Chip>
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold text-navy-800 sm:text-4xl">
            Welcome aboard, {currentEmployee.name.split(" ")[0]}! 🎉
          </h1>
          <p className="mt-3 max-w-2xl font-medium text-navy-700/80">
            {COMPANY.welcomeMessage}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="text-xl font-extrabold text-navy-800">
          Your onboarding in 3 steps
        </h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {steps.map((step, i) => (
            <Card as="li" key={step.title} className="flex flex-col gap-2">
              <span className="text-3xl" aria-hidden="true">
                {step.icon}
              </span>
              <span className="text-xs font-black tracking-wide text-gold-600 uppercase">
                Step {i + 1}
              </span>
              <h3 className="font-bold text-navy-800">{step.title}</h3>
              <p className="text-sm font-medium text-navy-500">{step.desc}</p>
            </Card>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/onboarding"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-navy-700 px-6 py-2.5 text-sm font-bold text-white shadow-soft transition duration-150 hover:bg-navy-600 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500 active:scale-[0.97] sm:w-auto"
          >
            Begin Step 1 — Discover Harita Nickel →
          </Link>
        </div>
      </section>
    </div>
  );
}
