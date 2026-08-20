# Harita Nickel — New Employee Onboarding & Quiz

A demo onboarding portal for Harita Nickel new hires, built with **React + Vite + Tailwind CSS v4**.

## Features

- **New Employee flow**: register with name + role → welcome page → onboarding material (company story, values, rules & safety, job responsibilities) → timed, role-tailored readiness quiz → results with correct-answer review and per-area KPIs → personalized learning path (resources, certifications, people to contact).
- **HR view**: switchable from the header. Dashboard of all new hires with onboarding status, quiz score, KPI breakdown, and a timeline of actions taken.
- **Roles**: top 5 open roles from careers.haritanickel.com are fully supported; the rest are listed as "coming soon".
- Data is stored in the browser's `localStorage` (demo prototype — no backend).

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs a static site in `dist/` — deployable to Vercel, Netlify, or GitHub Pages as-is (routing uses hash URLs, so no rewrite rules are needed).
