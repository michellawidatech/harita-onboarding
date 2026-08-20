import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { useApp } from "../context/AppContext";

export default function Header() {
  const { currentEmployee } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const isHR = location.pathname.startsWith("/hr");

  return (
    <header className="sticky top-0 z-40 bg-white/90 shadow-soft backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="rounded-full focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
          aria-label="Harita Nickel onboarding home"
        >
          <Logo />
        </Link>

        <nav aria-label="Account role" className="flex items-center gap-2">
          {currentEmployee && !isHR && (
            <span className="hidden text-sm font-semibold text-navy-500 sm:block">
              Hi, {currentEmployee.name.split(" ")[0]}
            </span>
          )}
          <div
            className="flex items-center rounded-full bg-mint-100 p-1"
            role="group"
            aria-label="Switch between employee and HR view"
          >
            <button
              type="button"
              onClick={() => navigate(currentEmployee ? "/welcome" : "/")}
              aria-pressed={!isHR}
              className={`min-h-9 rounded-full px-4 text-xs font-bold transition duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500 sm:text-sm ${
                !isHR
                  ? "bg-navy-700 text-white shadow-soft"
                  : "text-navy-500 hover:bg-white"
              }`}
            >
              New Employee
            </button>
            <button
              type="button"
              onClick={() => navigate("/hr")}
              aria-pressed={isHR}
              className={`min-h-9 rounded-full px-4 text-xs font-bold transition duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500 sm:text-sm ${
                isHR
                  ? "bg-navy-700 text-white shadow-soft"
                  : "text-navy-500 hover:bg-white"
              }`}
            >
              HR
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
