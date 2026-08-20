export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-full bg-navy-700 font-serif text-xl font-bold italic text-gold-400"
      >
        H
      </span>
      <span className="leading-tight">
        <span className="block text-base font-extrabold tracking-[0.18em] text-navy-800">
          HARITA
        </span>
        <span className="block text-[0.6rem] font-semibold tracking-[0.42em] text-gold-600">
          NICKEL
        </span>
      </span>
    </span>
  );
}
