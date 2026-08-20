import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { loadState, saveState, createEmployee } from "../lib/store";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const registerEmployee = useCallback((name, roleId) => {
    const employee = createEmployee(name, roleId);
    setState((s) => ({
      ...s,
      employees: { ...s.employees, [employee.id]: employee },
      currentEmployeeId: employee.id,
    }));
    return employee;
  }, []);

  const updateEmployee = useCallback((id, updater) => {
    setState((s) => {
      const existing = s.employees[id];
      if (!existing) return s;
      return {
        ...s,
        employees: { ...s.employees, [id]: updater(existing) },
      };
    });
  }, []);

  const logAction = useCallback(
    (id, type, label) => {
      updateEmployee(id, (emp) => ({
        ...emp,
        actions: [...emp.actions, { type, label, at: new Date().toISOString() }],
      }));
    },
    [updateEmployee]
  );

  const setCurrentEmployee = useCallback((id) => {
    setState((s) => ({ ...s, currentEmployeeId: id }));
  }, []);

  const value = {
    state,
    employees: Object.values(state.employees).sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    ),
    currentEmployee: state.currentEmployeeId
      ? state.employees[state.currentEmployeeId] ?? null
      : null,
    registerEmployee,
    updateEmployee,
    logAction,
    setCurrentEmployee,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
