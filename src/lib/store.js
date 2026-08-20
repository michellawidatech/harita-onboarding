const STORAGE_KEY = "harita_onboarding_v1";

const defaultState = {
  employees: {},
  currentEmployeeId: null,
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch {
    return { ...defaultState };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or unavailable — app keeps working in memory
  }
}

export function makeId() {
  return `emp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createEmployee(name, roleId) {
  const now = new Date().toISOString();
  return {
    id: makeId(),
    name: name.trim(),
    roleId,
    createdAt: now,
    onboarding: { completed: false, completedAt: null },
    quiz: {
      status: "not_started", // not_started | in_progress | completed | timed_out
      score: 0,
      total: 0,
      categoryScores: {},
      answers: [],
      startedAt: null,
      completedAt: null,
      timeTakenSec: null,
    },
    actions: [{ type: "registered", label: "Registered for onboarding", at: now }],
  };
}
