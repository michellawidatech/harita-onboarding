// Learning paths per quiz category. Company-wide categories are shared;
// the "role" category is tailored per role. Contact names are illustrative for this demo.
const COMMON_PLAN = {
  company: {
    advice:
      "Knowing the company's story helps you connect your daily work to the bigger picture — from Obi Island ore to the batteries in electric vehicles.",
    resources: [
      {
        id: "res-com-1",
        title: "Harita Nickel corporate profile & milestones (tbpnickel.com)",
        type: "Reading",
        duration: "45 min",
      },
      {
        id: "res-com-2",
        title: "Sustainability Report 2024 — highlights chapter",
        type: "Report",
        duration: "1–2 hrs",
      },
      {
        id: "res-com-3",
        title: "From Limonite to EV Battery: HPAL explained (internal induction video)",
        type: "Video",
        duration: "30 min",
      },
    ],
    certifications: [],
    contacts: [
      {
        name: "Dewi Anggraini",
        title: "Corporate Communications Lead",
        channel: "Jakarta Head Office",
      },
      {
        name: "Rizky Pratama",
        title: "Induction Program Coordinator",
        channel: "HR & GA, Site Kawasi",
      },
    ],
  },
  values: {
    advice:
      "The HARITA values are how we behave, not just what we post on walls. The best way to learn them is to watch them in action — and ask questions.",
    resources: [
      {
        id: "res-val-1",
        title: "HARITA Core Values handbook (Humility → Accountability)",
        type: "Handbook",
        duration: "30 min",
      },
      {
        id: "res-val-2",
        title: "Code of Ethics and Conduct — full text",
        type: "Policy",
        duration: "45 min",
      },
      {
        id: "res-val-3",
        title: "New-hire buddy session: values in daily site life",
        type: "Mentoring",
        duration: "1 hr",
      },
    ],
    certifications: ["Anti-Corruption & Anti-Bribery Awareness (mandatory, 100% of employees)"],
    contacts: [
      {
        name: "Siti Nurhaliza",
        title: "People & Culture Specialist",
        channel: "HR & Adm Dept",
      },
      {
        name: "Yohanes Wattimena",
        title: "Senior Supervisor & Values Champion",
        channel: "Site Kawasi",
      },
    ],
  },
  safety: {
    advice:
      "Safety knowledge is the one area where 'good enough' doesn't exist. Aim for 100% here — your life and your teammates' lives depend on it.",
    resources: [
      {
        id: "res-saf-1",
        title: "Site HSE induction & hazard identification (HIRADC) training",
        type: "Training",
        duration: "Half day",
      },
      {
        id: "res-saf-2",
        title: "Permit-to-Work & Job Safety Analysis walkthrough",
        type: "Workshop",
        duration: "2 hrs",
      },
      {
        id: "res-saf-3",
        title: "Emergency Response & ICS orientation + site drill schedule",
        type: "Drill",
        duration: "Ongoing",
      },
    ],
    certifications: [
      "ISO 45001 Awareness",
      "Basic Life Support / First Aid (with Khairun University program)",
    ],
    contacts: [
      {
        name: "Budi Santoso",
        title: "HSE Superintendent",
        channel: "HSE Dept, Site Kawasi",
      },
      {
        name: "Maria Kelrey",
        title: "Emergency Response Team Coordinator",
        channel: "OHS, Site Kawasi",
      },
    ],
  },
};

const ROLE_PLANS = {
  "project-admin-staff": {
    role: {
      advice:
        "Your value grows with two skills: sharper Mandarin for technical/production vocabulary, and bulletproof document administration.",
      resources: [
        {
          id: "res-pas-1",
          title: "Technical Mandarin for mining & production glossary",
          type: "Course",
          duration: "4 weeks",
        },
        {
          id: "res-pas-2",
          title: "Document control & filing standards (project administration SOP)",
          type: "SOP",
          duration: "1 hr",
        },
        {
          id: "res-pas-3",
          title: "Shadow a senior project translator for one meeting cycle",
          type: "Mentoring",
          duration: "1 week",
        },
      ],
      certifications: ["HSK 6 (next level up from the required HSK 5)"],
      contacts: [
        {
          name: "Chen Wei / Pak Hendra",
          title: "Senior Project Translator",
          channel: "Production, Site Kawasi",
        },
        {
          name: "Ayu Lestari",
          title: "Document Control Officer",
          channel: "Production, Site Kawasi",
        },
      ],
    },
  },
  "ir-er-supervisor": {
    role: {
      advice:
        "Strong IR supervisors combine legal precision with people skills. Deepen your UU Cipta Kerja knowledge and practice structured dispute resolution.",
      resources: [
        {
          id: "res-ir-1",
          title: "UU Cipta Kerja & implementing regulations — employment cluster deep-dive",
          type: "Course",
          duration: "2 days",
        },
        {
          id: "res-ir-2",
          title: "Bipartite negotiation & grievance handling playbook",
          type: "Playbook",
          duration: "2 hrs",
        },
        {
          id: "res-ir-3",
          title: "Company Regulation (Peraturan Perusahaan) & CLA briefing",
          type: "Policy",
          duration: "Half day",
        },
      ],
      certifications: [
        "Sertifikasi Hubungan Industrial (BNSP)",
        "Certified Human Resources Professional",
      ],
      contacts: [
        {
          name: "Ratna Sari Dewi",
          title: "HR & Adm Dept Head",
          channel: "Site Kawasi",
        },
        {
          name: "Andi Firmansyah",
          title: "Legal Counsel, Employment",
          channel: "Jakarta Head Office",
        },
      ],
    },
  },
  "secretary-external-relations": {
    role: {
      advice:
        "Level up the three pillars of your craft: executive scheduling, flawless travel & expense handling, and professional bilingual correspondence.",
      resources: [
        {
          id: "res-sec-1",
          title: "Executive calendar & stakeholder management masterclass",
          type: "Course",
          duration: "1 day",
        },
        {
          id: "res-sec-2",
          title: "Travel, reimbursement & petty cash SOP (Finance & Accounting)",
          type: "SOP",
          duration: "1 hr",
        },
        {
          id: "res-sec-3",
          title: "Business English correspondence for government & partner relations",
          type: "Course",
          duration: "4 weeks",
        },
      ],
      certifications: ["Certified Administrative Professional (BNSP Administrasi Perkantoran)"],
      contacts: [
        {
          name: "Grace Tanuwijaya",
          title: "Executive Assistant to Director",
          channel: "Jakarta Head Office",
        },
        {
          name: "Fajar Nugroho",
          title: "External Relations Manager",
          channel: "CSR & Land Acquisition, Jakarta",
        },
      ],
    },
  },
  "environment-monitoring-officer": {
    role: {
      advice:
        "Grow from sampling technician toward environmental analyst: master the certified competencies and understand how your data feeds ESG reporting.",
      resources: [
        {
          id: "res-env-1",
          title: "Environmental sampling & chain-of-custody field SOP",
          type: "SOP",
          duration: "2 hrs",
        },
        {
          id: "res-env-2",
          title: "Water & air quality analysis and reporting workshop",
          type: "Workshop",
          duration: "2 days",
        },
        {
          id: "res-env-3",
          title: "Decarbonization program tour: waste heat recovery, solar PV, B35",
          type: "Site visit",
          duration: "Half day",
        },
      ],
      certifications: [
        "PCUA (Pengambil Contoh Uji Air — certified water sampler)",
        "POPAL (Wastewater Treatment Operator)",
        "POIPU (Air Emission Control Operator)",
      ],
      contacts: [
        {
          name: "Ir. Bambang Wijaya",
          title: "Environment Operations Superintendent",
          channel: "Enviro & BI, Site",
        },
        {
          name: "Nurul Hidayah",
          title: "ESG Reporting Analyst",
          channel: "Sustainability, Jakarta",
        },
      ],
    },
  },
  "geotech-lab-foreman": {
    role: {
      advice:
        "Your credibility is your data. Sharpen lab quality management and geotechnical software skills so engineering never has to second-guess a report.",
      resources: [
        {
          id: "res-geo-1",
          title: "Soil mechanics testing standards (SNI/ASTM) refresher",
          type: "Course",
          duration: "3 days",
        },
        {
          id: "res-geo-2",
          title: "Plaxis & Geostudio applied modeling workshop",
          type: "Workshop",
          duration: "2 days",
        },
        {
          id: "res-geo-3",
          title: "Lab equipment calibration & QA/QC program",
          type: "SOP",
          duration: "Half day",
        },
      ],
      certifications: [
        "POP (Pengawas Operasional Pertama — first-line mining supervisor, Kemnaker/ESDM)",
        "Laboratory Quality Management (ISO/IEC 17025 awareness)",
      ],
      contacts: [
        {
          name: "Dr. Agus Salim",
          title: "Senior Geotechnical Engineer",
          channel: "Engineering, Site Kawasi",
        },
        {
          name: "Linda Marpaung",
          title: "QA/QC Coordinator",
          channel: "Technical Support, Site",
        },
      ],
    },
  },
};

export function getLearningPlan(roleId) {
  return { ...COMMON_PLAN, ...(ROLE_PLANS[roleId] ?? {}) };
}
