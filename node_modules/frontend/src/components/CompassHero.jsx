import { useEffect, useMemo, useState } from "react";


const DEFAULT_UNIVERSITIES = [
  { id: "lpu", name: "LPU", sub: "Online", initials: "L", angle: 305, pos: "top-[6%] left-[4%]" },
  { id: "amity", name: "Amity", sub: "University", initials: "A", angle: 55, pos: "top-[8%] right-[2%]" },
  { id: "manipal", name: "Manipal", sub: "University", initials: "M", angle: 215, pos: "bottom-[8%] left-[2%]" },
  { id: "vit", name: "VIT", sub: "Vellore", initials: "V", angle: 125, pos: "bottom-[10%] right-[4%]" },
];

const CX = 150; // compass centre in the SVG viewBox

function polar(r, deg) {
  const a = ((deg - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CX + r * Math.sin(a)];
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function Compass({ rotation }) {
  // Tick marks: long every 30deg, medium every 10deg, short every 5deg
  const ticks = useMemo(() => {
    const list = [];
    for (let d = 0; d < 360; d += 5) {
      const len = d % 30 === 0 ? 9 : d % 10 === 0 ? 6 : 3.5;
      const [x1, y1] = polar(112, d);
      const [x2, y2] = polar(112 - len, d);
      list.push({ d, x1, y1, x2, y2, strong: d % 30 === 0 });
    }
    return list;
  }, []);

  return (
    <svg viewBox="0 0 300 300" className="h-full w-full" role="img" aria-label="Compass">
      <defs>
        <radialGradient id="dial" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eaf1ff" />
        </radialGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2f5bea" />
          <stop offset="100%" stopColor="#0a2472" />
        </linearGradient>
        <linearGradient id="blueNeedle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b6cf5" />
          <stop offset="100%" stopColor="#0a2472" />
        </linearGradient>
        <linearGradient id="yellowNeedle" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffd633" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* outer rings */}
      <circle cx={CX} cy={CX} r="147" fill="none" stroke="#2f5bea" strokeOpacity="0.15" strokeDasharray="2 5" />
      <circle cx={CX} cy={CX} r="138" fill="url(#ring)" />
      <circle cx={CX} cy={CX} r="128" fill="#ffffff" />
      <circle cx={CX} cy={CX} r="124" fill="url(#dial)" />
      <circle cx={CX} cy={CX} r="124" fill="none" stroke="#f5b800" strokeWidth="1.5" />

      {/* ticks */}
      {ticks.map((t) => (
        <line
          key={t.d}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke="#0a2472"
          strokeOpacity={t.strong ? 0.85 : 0.4}
          strokeWidth={t.strong ? 1.3 : 0.8}
        />
      ))}

      {/* inner guide ring */}
      <circle cx={CX} cy={CX} r="62" fill="none" stroke="#2f5bea" strokeOpacity="0.15" />

      {/* cardinal letters */}
      <g fontSize="13" fontWeight="700" textAnchor="middle" dominantBaseline="middle">
        <text x={CX} y="38" fill="#d98a00">N</text>
        <text x="262" y={CX} fill="#0a2472">E</text>
        <text x={CX} y="262" fill="#0a2472">S</text>
        <text x="38" y={CX} fill="#0a2472">W</text>
      </g>

      {/* needle: yellow end points at the active card */}
      <g
        style={{
          transform: `rotate(${rotation}deg)`,
          transformOrigin: `${CX}px ${CX}px`,
          transition: "transform 1.1s cubic-bezier(0.34, 1.35, 0.5, 1)",
          filter: "drop-shadow(0 3px 4px rgba(10,36,114,0.25))",
        }}
      >
        <polygon points={`${CX},48 ${CX - 8},${CX} ${CX + 8},${CX}`} fill="url(#blueNeedle)" />
        <polygon points={`${CX},252 ${CX - 8},${CX} ${CX + 8},${CX}`} fill="url(#yellowNeedle)" />
      </g>

      {/* centre cap */}
      <circle cx={CX} cy={CX} r="10" fill="#fff" stroke="#f5b800" strokeWidth="2" />
      <circle cx={CX} cy={CX} r="5.5" fill="#0a2472" />
    </svg>
  );
}

function UniversityCard({ uni, active, onHover }) {
  return (
    <button
      type="button"
      onMouseEnter={() => onHover(uni.id)}
      onFocus={() => onHover(uni.id)}
      className={`absolute ${uni.pos} flex items-center gap-2.5 rounded-xl border bg-white px-3 py-2 text-left transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
        active
          ? "scale-105 border-amber-400 opacity-100 shadow-[0_10px_30px_rgba(245,184,0,0.35)]"
          : "border-blue-100 opacity-60 shadow-[0_4px_14px_rgba(29,78,216,0.08)]"
      }`}
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition-colors duration-500 ${
          active ? "bg-blue-700 text-amber-300" : "bg-blue-50 text-blue-700"
        }`}
      >
        {uni.initials}
      </span>
      <span className="text-[11px] font-semibold leading-tight text-blue-950">
        {uni.name}
        <br />
        {uni.sub}
      </span>
    </button>
  );
}

export default function CompassHero({
  universities = DEFAULT_UNIVERSITIES,
  title = "So, where should you actually go?",
  subtitle = "Get your personal college shortlist in 30 seconds. Based on your interests, budget, and goals.",
  ctaLabel = "Find my top matches",
}) {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState("manipal");
  const [paused, setPaused] = useState(false);

  // auto-cycle through the universities
  useEffect(() => {
    if (reduced || paused) return;
    const t = setInterval(() => {
      setActiveId((cur) => {
        const i = universities.findIndex((u) => u.id === cur);
        return universities[(i + 1) % universities.length].id;
      });
    }, 3000);
    return () => clearInterval(t);
  }, [reduced, paused, universities]);

  const active = universities.find((u) => u.id === activeId) ?? universities[0];
  const rotation = active.angle - 180;

  return (
    <section className="relative overflow-hidden bg-white text-blue-950">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700;12..96,800&display=swap');
        .compass-hero-font { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
        .compass-hero-dots {
          background-image: radial-gradient(rgba(29,78,216,0.12) 1px, transparent 1px);
          background-size: 22px 22px;
          mask-image: radial-gradient(ellipse at 75% 50%, #000 0%, transparent 70%);
          -webkit-mask-image: radial-gradient(ellipse at 75% 50%, #000 0%, transparent 70%);
        }
      `}</style>

      {/* soft background shapes */}
      <div className="compass-hero-dots pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-amber-200/50 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-linear-to-r from-blue-700 via-blue-500 to-amber-400" />

      <div className="compass-hero-font relative mx-auto grid min-h-110 max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-10">
        {/* left: copy */}
        <div className="max-w-md">
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-blue-950 sm:text-[44px]">
            {title}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{subtitle}</p>

          <button
  type="button"
  onClick={() => {
    window.location.href = "/universities";
  }}
  className="group mt-10 inline-flex items-center gap-3 rounded-full bg-linear-to-r from-blue-700 to-blue-500 py-2 pl-6 pr-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(29,78,216,0.35)] transition hover:shadow-[0_14px_30px_rgba(29,78,216,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
>
  {ctaLabel}
  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-blue-950 transition-transform group-hover:translate-x-0.5">
    <svg
      width="8"
      height="14"
      viewBox="0 0 8 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
</button>
        </div>

        {/* right: compass + cards */}
        <div
          className="relative mx-auto h-85 w-full max-w-130 sm:h-95"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* faint guides + yellow dots */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 border-l border-dotted border-blue-200" />
          <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full -translate-y-1/2 border-t border-dotted border-blue-200" />
          <span className="pointer-events-none absolute left-1/2 top-[3%] h-1 w-1 rounded-full bg-amber-400" />
          <span className="pointer-events-none absolute bottom-[3%] left-1/2 h-1 w-1 rounded-full bg-amber-400" />
          <span className="pointer-events-none absolute left-[3%] top-1/2 h-1 w-1 rounded-full bg-amber-400" />
          <span className="pointer-events-none absolute right-[3%] top-1/2 h-1 w-1 rounded-full bg-amber-400" />

          <div className="absolute left-1/2 top-1/2 h-65 w-65 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_24px_36px_rgba(29,78,216,0.22)] sm:h-72.5 sm:w-72.5">
            <Compass rotation={rotation} />
          </div>

          {universities.map((u) => (
            <UniversityCard key={u.id} uni={u} active={u.id === activeId} onHover={setActiveId} />
          ))}
        </div>
      </div>
    </section>
  );
}