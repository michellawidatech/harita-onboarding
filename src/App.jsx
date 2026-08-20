import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Register from "./pages/Register";
import Welcome from "./pages/Welcome";
import Onboarding from "./pages/Onboarding";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import Learning from "./pages/Learning";
import HRDashboard from "./pages/HRDashboard";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/hr" element={<HRDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="px-4 py-6 text-center text-xs font-semibold text-navy-400">
        Harita Nickel — New Employee Onboarding · Demo prototype
      </footer>
    </div>
  );
}
