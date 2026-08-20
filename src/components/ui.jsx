export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-500 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    primary:
      "bg-teal-500 text-white shadow-soft hover:bg-teal-600 hover:shadow-lift",
    gold: "bg-gold-400 text-navy-800 shadow-soft hover:bg-gold-300 hover:shadow-lift",
    navy: "bg-navy-700 text-white shadow-soft hover:bg-navy-600 hover:shadow-lift",
    soft: "bg-white text-navy-700 shadow-soft hover:bg-mint-50 hover:shadow-lift",
    ghost: "text-navy-600 hover:bg-navy-50",
  };
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}

export function Card({ as: Tag = "div", className = "", ...props }) {
  return (
    <Tag
      className={`rounded-3xl bg-white p-6 shadow-soft ${className}`}
      {...props}
    />
  );
}

export function Chip({ tone = "gold", className = "", ...props }) {
  const tones = {
    gold: "bg-gold-100 text-gold-800",
    teal: "bg-teal-100 text-teal-800",
    navy: "bg-navy-50 text-navy-700",
    mint: "bg-mint-200 text-teal-900",
    green: "bg-emerald-100 text-emerald-800",
    red: "bg-rose-100 text-rose-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${tones[tone]} ${className}`}
      {...props}
    />
  );
}

export function ProgressBar({ value, max = 100, tone = "teal", label }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  const tones = {
    teal: "bg-teal-500",
    gold: "bg-gold-400",
    navy: "bg-navy-600",
    green: "bg-emerald-500",
    red: "bg-rose-400",
  };
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="h-2.5 w-full overflow-hidden rounded-full bg-navy-50"
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ${tones[tone]}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
