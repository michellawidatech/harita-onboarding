import { Link } from "react-router-dom";

const variants = {
  primary: "bg-teal-500 text-white shadow-soft hover:bg-teal-600 hover:shadow-lift",
  gold: "bg-gold-400 text-navy-800 shadow-soft hover:bg-gold-300 hover:shadow-lift",
  navy: "bg-navy-700 text-white shadow-soft hover:bg-navy-600 hover:shadow-lift",
  soft: "bg-white text-navy-700 shadow-soft hover:bg-mint-50 hover:shadow-lift",
};

export default function LinkButton({ to, variant = "primary", className = "", children }) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500 active:scale-[0.97] ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
