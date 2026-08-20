import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { ROLES, COMING_SOON } from "../data/jobs";
import { Button, Card, Chip } from "../components/ui";

export default function Register() {
  const { registerEmployee } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [roleId, setRoleId] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!roleId) {
      setError("Please choose your role to continue.");
      return;
    }
    registerEmployee(name, roleId);
    navigate("/welcome");
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gold-400">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="text-sm font-bold tracking-wide text-navy-700/70 uppercase">
            New Employee Onboarding
          </p>
          <h1 className="mt-2 max-w-xl text-3xl font-extrabold text-navy-800 sm:text-4xl">
            Welcome to the Harita Nickel family 👋
          </h1>
          <p className="mt-3 max-w-xl font-medium text-navy-700/80">
            Tell us who you are and we&apos;ll guide you through everything you
            need for a great start — our story, our values, your role, and a
            short quiz to map your strengths.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <form onSubmit={handleSubmit} noValidate>
          <Card className="mx-auto -mt-16 max-w-2xl sm:p-8">
            <label
              htmlFor="fullname"
              className="block text-sm font-bold text-navy-700"
            >
              Your full name
            </label>
            <input
              id="fullname"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g. Putri Ramadhani"
              className="mt-2 w-full rounded-2xl bg-mint-100 px-5 py-3.5 font-medium text-navy-800 placeholder:text-navy-300 focus:bg-mint-50 focus:outline-3 focus:outline-teal-500"
            />

            <fieldset className="mt-8">
              <legend className="text-sm font-bold text-navy-700">
                Choose your role
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {ROLES.map((role) => {
                  const selected = roleId === role.id;
                  return (
                    <label
                      key={role.id}
                      className={`relative flex min-h-11 cursor-pointer flex-col gap-1.5 rounded-2xl p-4 transition duration-150 ${
                        selected
                          ? "bg-navy-700 text-white shadow-lift"
                          : "bg-mint-100 hover:bg-mint-200"
                      } has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal-500`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={role.id}
                        checked={selected}
                        onChange={() => {
                          setRoleId(role.id);
                          if (error) setError("");
                        }}
                        className="sr-only"
                      />
                      <span className="font-bold">{role.title}</span>
                      <span
                        className={`text-xs font-semibold ${
                          selected ? "text-mint-200" : "text-navy-400"
                        }`}
                      >
                        {role.type} · {role.location}
                      </span>
                      <Chip tone={selected ? "gold" : "navy"} className="w-fit">
                        {role.dept}
                      </Chip>
                      {selected && (
                        <span
                          aria-hidden="true"
                          className="absolute top-3 right-3 grid size-6 place-items-center rounded-full bg-gold-400 text-xs font-black text-navy-800"
                        >
                          ✓
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {COMING_SOON.length > 0 && (
              <details className="mt-4 rounded-2xl bg-mint-50 p-4">
                <summary className="cursor-pointer text-sm font-bold text-navy-500">
                  Other roles — onboarding coming soon ({COMING_SOON.length})
                </summary>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {COMING_SOON.map((job) => (
                    <li key={`${job.title}-${job.dept}-${job.location}`}>
                      <Chip tone="navy" title={`${job.dept} · ${job.location}`}>
                        {job.title}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            {error && (
              <p role="alert" className="mt-4 text-sm font-bold text-rose-600">
                {error}
              </p>
            )}

            <Button type="submit" variant="primary" className="mt-6 w-full">
              Start my onboarding →
            </Button>
          </Card>
        </form>
      </section>
    </div>
  );
}
