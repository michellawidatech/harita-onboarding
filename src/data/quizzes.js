// Role-tailored onboarding quiz. Facts sourced from tbpnickel.com and careers.haritanickel.com (Aug 2026).
export const QUIZ_TIME_SECONDS = 10 * 60;
export const KPI_TARGET = 80;

export const CATEGORIES = {
  company: "Company Knowledge",
  values: "Values & Culture",
  safety: "Safety & Compliance",
  role: "Role Skills",
};

const COMMON_QUESTIONS = [
  // — Company Knowledge —
  {
    id: "c1",
    category: "company",
    question: "Where are Harita Nickel's main mining and processing operations located?",
    options: [
      "Obi Island, South Halmahera, North Maluku",
      "Sorowako, South Sulawesi",
      "Weda Bay, Central Halmahera",
      "Morowali, Central Sulawesi",
    ],
    answerIndex: 0,
    explanation:
      "Harita Nickel operates an integrated mining and processing complex at Desa Kawasi on Obi Island, South Halmahera Regency, North Maluku — hence our tagline 'Dari Obi Untuk Indonesia'.",
  },
  {
    id: "c2",
    category: "company",
    question:
      "Harita Nickel's legal entity, PT Trimegah Bangun Persada Tbk, is listed on the Indonesia Stock Exchange under which ticker?",
    options: ["HRTA", "NCKL", "TBPN", "OBIN"],
    answerIndex: 1,
    explanation:
      "The company listed on the IDX on April 12, 2023 under the ticker NCKL, in one of Indonesia's largest IPOs of that year.",
  },
  {
    id: "c3",
    category: "company",
    question: "What Indonesian-first technology did Harita Nickel pioneer on Obi Island?",
    options: [
      "The first underground nickel mine",
      "The first nickel refinery using HPAL (High Pressure Acid Leach) technology",
      "The first stainless steel mill",
      "The first lithium battery factory",
    ],
    answerIndex: 1,
    explanation:
      "In 2018 Harita Nickel built Indonesia's first HPAL refinery (PT Halmahera Persada Lygend), which turns low-grade limonite ore into battery raw materials.",
  },
  {
    id: "c4",
    category: "company",
    question:
      "Limonite ore was once treated as waste. Through HPAL, it now becomes MHP and then which two battery materials?",
    options: [
      "Ferronickel and stainless steel",
      "Lithium carbonate and graphite",
      "Nickel sulfate and cobalt sulfate",
      "Copper cathode and aluminium ingot",
    ],
    answerIndex: 2,
    explanation:
      "Limonite is refined into Mixed Hydroxide Precipitate (MHP), then into nickel sulfate and cobalt sulfate — precursor materials for electric vehicle batteries. Production and export began in 2023.",
  },
  // — Values & Culture —
  {
    id: "v1",
    category: "values",
    question: "Harita Nickel's six core values spell out an acronym. What is it?",
    options: ["NICKEL", "HARITA", "OBI-01", "TBPNIC"],
    answerIndex: 1,
    explanation:
      "Humility, Achievement Oriented, Respect for Every Individual, Integrity, Teamwork, Accountability — together they spell HARITA.",
  },
  {
    id: "v2",
    category: "values",
    question:
      "\"Being humble and willing to listen to others to create a caring culture\" describes which core value?",
    options: ["Accountability", "Integrity", "Teamwork", "Humility"],
    answerIndex: 3,
    explanation:
      "That is the definition of Humility — the H in HARITA and the first of our six core values.",
  },
  {
    id: "v3",
    category: "values",
    question:
      "You made a mistake in a report that nobody else has noticed yet. Based on the value of Integrity, what should you do?",
    options: [
      "Quietly fix it next month so nobody finds out",
      "Own the mistake, correct it, and inform those affected",
      "Wait to see if anyone raises it first",
      "Blame the template you were given",
    ],
    answerIndex: 1,
    explanation:
      "Integrity at Harita Nickel means working with sincerity and taking responsibility for your own mistakes — openly and promptly.",
  },
  {
    id: "v4",
    category: "values",
    question: "The value of Teamwork at Harita Nickel is described as working with an 'abundance mentality'. What does that mean in practice?",
    options: [
      "Compete with colleagues so the best person wins",
      "Focus only on your own targets",
      "Care for, help, and be sincere with teammates so the group succeeds",
      "Always agree with the majority to avoid conflict",
    ],
    answerIndex: 2,
    explanation:
      "Teamwork means orienting yourself to group success with an abundance mentality: caring, helping, and sincere.",
  },
  // — Safety & Compliance —
  {
    id: "s1",
    category: "safety",
    question: "Before starting a high-risk activity on site, what must be in place?",
    options: [
      "A verbal OK from a colleague",
      "A valid Permit-to-Work plus a Job Safety Analysis",
      "Nothing, if you have done the task before",
      "A note in the logbook after the job is done",
    ],
    answerIndex: 1,
    explanation:
      "Harita Nickel operates a Permit-to-Work system for high-risk activities, planned with a Job Safety Analysis (JSA) and pre-job safety meetings. No permit, no work.",
  },
  {
    id: "s2",
    category: "safety",
    question: "You spot an unsafe condition, but it's not in your work area. What do you do?",
    options: [
      "Report it quickly and accurately through the proper channel",
      "Ignore it — it's not your responsibility",
      "Mention it casually at lunch",
      "Fix it yourself without telling anyone",
    ],
    answerIndex: 0,
    explanation:
      "Every worker must report incidents, unsafe conditions, and unsafe acts quickly and accurately — it's a core HSE competency for all employees, wherever the hazard is.",
  },
  {
    id: "s3",
    category: "safety",
    question:
      "Harita Nickel's Integrated Management System combines ISO 14001, ISO 26000, and which occupational health & safety standard?",
    options: ["ISO 9001", "ISO 27001", "ISO 45001", "ISO 50001"],
    answerIndex: 2,
    explanation:
      "ISO 45001 is the occupational health & safety standard — held by PT TBP, PT HPL, PT HJF, and PT MSP — combined with ISO 14001 (environment) and ISO 26000 (social responsibility).",
  },
  {
    id: "s4",
    category: "safety",
    question:
      "A vendor offers you a personal 'thank-you' payment to speed up their paperwork. What is the right response?",
    options: [
      "Accept it if it's small",
      "Refuse and report it confidentially to pengaduan@haritanickel.com",
      "Accept it but declare it later",
      "Refuse politely and keep it to yourself",
    ],
    answerIndex: 1,
    explanation:
      "Harita Nickel has zero tolerance for bribery and corruption. Violations should be reported through the whistleblowing channel pengaduan@haritanickel.com — reporter confidentiality is guaranteed.",
  },
];

const ROLE_QUESTIONS = {
  "project-admin-staff": [
    {
      id: "r-pas-1",
      category: "role",
      question: "As Project Admin Staff (Production) at Site Kawasi, what work roster applies to you?",
      options: [
        "5 days on, 2 days off",
        "10 weeks onsite, 2 weeks offsite",
        "6 months onsite, 1 month offsite",
        "Fully remote",
      ],
      answerIndex: 1,
      explanation:
        "This role follows a 10-2 roster: ten weeks working at Site Pulau Obi, then two weeks off.",
    },
    {
      id: "r-pas-2",
      category: "role",
      question: "What Mandarin proficiency level does your role require?",
      options: ["HSK 2", "HSK 3", "HSK 5", "No Mandarin needed"],
      answerIndex: 2,
      explanation:
        "The role requires spoken and written Mandarin equivalent to HSK 5, since you bridge Indonesian and Mandarin-speaking project teams.",
    },
    {
      id: "r-pas-3",
      category: "role",
      question:
        "During a production meeting, a Mandarin-speaking engineer gives a technical instruction you don't fully understand. What's the best move?",
      options: [
        "Translate it approximately — close enough is fine",
        "Skip that part of the translation",
        "Ask them to clarify before translating, then confirm both sides understood",
        "Guess based on the previous meeting",
      ],
      answerIndex: 2,
      explanation:
        "In a production environment, a mistranslated instruction can become a safety or quality issue. Accuracy beats speed: clarify first, then confirm understanding on both sides.",
    },
    {
      id: "r-pas-4",
      category: "role",
      question: "Which habit best keeps project administration under control?",
      options: [
        "Keep documents in personal folders only you understand",
        "File documents systematically with consistent names so anyone on the team can retrieve them",
        "Print everything and store it in a drawer",
        "Rely on memory for meeting outcomes",
      ],
      answerIndex: 1,
      explanation:
        "Careful, detail-oriented administration means documents are complete, consistently named, and retrievable by the whole team — not just by you.",
    },
  ],
  "ir-er-supervisor": [
    {
      id: "r-ir-1",
      category: "role",
      question:
        "Which Indonesian law is central to your daily work in industrial relations at Harita Nickel?",
      options: [
        "UU Cipta Kerja (Job Creation Law)",
        "UU Pers (Press Law)",
        "UU ITE (Electronic Information Law)",
        "UU Minerba only",
      ],
      answerIndex: 0,
      explanation:
        "The role explicitly requires understanding of the Job Creation Law (UU Cipta Kerja), which governs modern Indonesian employment relationships.",
    },
    {
      id: "r-ir-2",
      category: "role",
      question:
        "An employee raises a dispute about their overtime pay. What is the correct first step?",
      options: [
        "Escalate straight to the labor court",
        "Resolve it through bipartite dialogue between the employee and the company first",
        "Ignore it unless a union gets involved",
        "Transfer the employee to another department",
      ],
      answerIndex: 1,
      explanation:
        "Indonesian industrial relations practice starts with bipartite deliberation — a documented, good-faith dialogue between the two parties — before any external mediation or court process.",
    },
    {
      id: "r-ir-3",
      category: "role",
      question: "Besides your law degree and IR experience, what license must you hold for this site role?",
      options: ["SIM C (motorcycle)", "SIM A (light vehicle, manual)", "Boat license", "Crane operator license"],
      answerIndex: 1,
      explanation:
        "The role requires a SIM A driving license and the ability to drive a manual light vehicle to move around the site.",
    },
    {
      id: "r-ir-4",
      category: "role",
      question: "What is the best way to prevent industrial disputes before they start?",
      options: [
        "Keep company regulations confidential",
        "Socialize company policies clearly and handle grievances early and fairly",
        "Only communicate through written warnings",
        "Avoid contact with employee representatives",
      ],
      answerIndex: 1,
      explanation:
        "Employee relations is proactive: when policies are socialized clearly and grievances are handled early, fairly, and consistently, most disputes never escalate.",
    },
  ],
  "secretary-external-relations": [
    {
      id: "r-sec-1",
      category: "role",
      question: "Which set of tasks best describes your core responsibilities?",
      options: [
        "Drilling supervision and ore grading",
        "Meeting schedules, travel bookings, reimbursements, document filing, and team finances",
        "Press releases and media buying",
        "Payroll processing for the whole company",
      ],
      answerIndex: 1,
      explanation:
        "As Secretary for External Relations you arrange schedules and appointments, book tickets and accommodation, process reimbursements, archive documents, and manage the team's finances.",
    },
    {
      id: "r-sec-2",
      category: "role",
      question: "Which two languages must you handle confidently, spoken and written?",
      options: [
        "Indonesian and English",
        "Indonesian and Mandarin",
        "English and Japanese",
        "Indonesian only",
      ],
      answerIndex: 0,
      explanation:
        "The role requires competent communication in both Indonesian and English, since External Relations deals with government, partners, and international stakeholders.",
    },
    {
      id: "r-sec-3",
      category: "role",
      question:
        "You discover your director is double-booked: a ministry meeting and a partner lunch at the same time. What do you do?",
      options: [
        "Let the director find out and decide on the spot",
        "Cancel both to be safe",
        "Flag it immediately, propose which to prioritize, and reschedule the other with all parties confirmed",
        "Send a junior colleague to the lunch without telling anyone",
      ],
      answerIndex: 2,
      explanation:
        "A great secretary manages conflicts proactively: surface the clash early, recommend a priority, and close the loop so every stakeholder knows the new plan.",
    },
    {
      id: "r-sec-4",
      category: "role",
      question: "What is the best practice for archiving External Relations documents?",
      options: [
        "A consistent naming and filing system so any authorized person can retrieve a document quickly",
        "Keep everything in your personal email",
        "Store documents on your desktop, sorted by memory",
        "Shred documents after each meeting",
      ],
      answerIndex: 0,
      explanation:
        "Filing and archiving is a core duty of the role — documents must stay complete, organized, and retrievable, not locked in one person's inbox.",
    },
  ],
  "environment-monitoring-officer": [
    {
      id: "r-env-1",
      category: "role",
      question: "Which certification qualifies you for this role?",
      options: [
        "PCUA, POPAL, or POIPU",
        "HSK 5",
        "SIM B2",
        "First Aid only",
      ],
      answerIndex: 0,
      explanation:
        "The role requires an environmental certification — PCUA, POPAL, or POIPU — plus a SIM A license and at least two years of experience.",
    },
    {
      id: "r-env-2",
      category: "role",
      question: "What is your primary day-to-day task on site?",
      options: [
        "Operating haul trucks",
        "Conducting environmental sampling and preparing monitoring reports",
        "Negotiating land compensation",
        "Managing the site canteen",
      ],
      answerIndex: 1,
      explanation:
        "Environment Monitoring Officers conduct sampling activities, monitor environmental quality, and prepare the reports that keep operations compliant.",
    },
    {
      id: "r-env-3",
      category: "role",
      question:
        "A water sample you collected shows results approaching the regulatory threshold. What do you do?",
      options: [
        "Wait for next month's sample to confirm the trend",
        "Round the number down in the report",
        "Report it immediately through the proper procedure so mitigation can start",
        "Discard the sample and take a new one from a cleaner spot",
      ],
      answerIndex: 2,
      explanation:
        "In 2024 Harita Nickel recorded zero incidents of emissions exceeding regulatory thresholds — that record depends on officers escalating early and honestly, never massaging data.",
    },
    {
      id: "r-env-4",
      category: "role",
      question: "What is Harita Nickel's long-term climate commitment that your monitoring work supports?",
      options: [
        "Net Zero Emissions by 2060",
        "Carbon neutral by 2025",
        "Doubling coal power by 2030",
        "No formal climate target",
      ],
      answerIndex: 0,
      explanation:
        "The company targets Net Zero Emissions by 2060, backed by initiatives like waste heat recovery, solar PV, and Biosolar B35 — your data tracks that progress.",
    },
  ],
  "geotech-lab-foreman": [
    {
      id: "r-geo-1",
      category: "role",
      question: "Which software set is listed as required familiarity for your role?",
      options: [
        "Photoshop, Illustrator, Figma",
        "ArcGIS, AutoCAD, Plaxis, Geostudio",
        "SAP, Oracle, Salesforce",
        "MATLAB, LabVIEW, Simulink",
      ],
      answerIndex: 1,
      explanation:
        "The Geotech Laboratory Foreman must be familiar with ArcGIS, AutoCAD, Plaxis, and Geostudio for geotechnical analysis and reporting.",
    },
    {
      id: "r-geo-2",
      category: "role",
      question: "What are you ultimately accountable for as lab foreman?",
      options: [
        "The quality, accuracy, and timeliness of all soil test results",
        "Ore sales contracts",
        "Site security patrols",
        "Employee payroll",
      ],
      answerIndex: 0,
      explanation:
        "You supervise soil-mechanics lab operations, manage the technician team and equipment, and ensure every test result is accurate, high-quality, and on time.",
    },
    {
      id: "r-geo-3",
      category: "role",
      question:
        "A soil test result looks abnormal compared to samples from the same area. What is the right response?",
      options: [
        "Publish it anyway — the numbers are the numbers",
        "Verify the equipment calibration and re-test before releasing the report",
        "Average it with last week's results",
        "Delete the result and log nothing",
      ],
      answerIndex: 1,
      explanation:
        "Engineering teams make slope-stability and construction decisions from your data. An abnormal result triggers verification — check calibration, procedure, and sample integrity, then re-test.",
    },
    {
      id: "r-geo-4",
      category: "role",
      question: "Your role is based on Pulau Obi with which roster?",
      options: [
        "10 weeks on, 2 weeks off",
        "2 weeks on, 2 weeks off",
        "Weekdays only, weekends off",
        "4 months on, 1 month off",
      ],
      answerIndex: 0,
      explanation:
        "The Geotech Laboratory Foreman role uses the 10-2 roster: ten weeks on site, two weeks of leave.",
    },
  ],
};

export function getQuizForRole(roleId) {
  return [...COMMON_QUESTIONS, ...(ROLE_QUESTIONS[roleId] ?? [])];
}
