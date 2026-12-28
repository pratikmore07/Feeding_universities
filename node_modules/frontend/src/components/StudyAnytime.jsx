import { useMemo, useState } from "react";


// Each segment covers 6 hours = 90deg. Angle 0 = 12 AM at the top, clockwise.
const SEGMENTS = [
  { id: "night", label: "Night", range: "12 AM – 6 AM", from: 0, to: 90, color: "#0a2472", soft: "#c9d3ee" },
  { id: "morning", label: "Morning", range: "6 AM – 12 PM", from: 90, to: 180, color: "#fbbf24", soft: "#fdeeba" },
  { id: "afternoon", label: "Afternoon", range: "12 PM – 6 PM", from: 180, to: 270, color: "#60a5fa", soft: "#d6e6fd" },
  { id: "evening", label: "Evening", range: "6 PM – 12 AM", from: 270, to: 360, color: "#2f5bea", soft: "#d2dcfb" },
];

const FEATURES = [
  {
    id: "morning",
    title: "Live at your hour",
    text: "Morning or late-night batches available. Choose the time when you learn best.",
    icon: (
      <path d="M12 7v5l3 2M12 21a9 9 0 100-18 9 9 0 000 18z" />
    ),
  },
  {
    id: "night",
    title: "Recorded lectures",
    text: "Watch again, pause, rewind or learn at your own pace.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M10.5 9l4 3-4 3V9z" fill="currentColor" />
      </>
    ),
  },
  {
    id: "afternoon",
    title: "Weekend exam windows",
    text: "Take your exams during windows that fit your week.",
    icon: <path d="M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />,
  },
  {
    id: "evening",
    title: "Zero commute",
    text: "Couch, café or commute. Your classroom goes where you go.",
    icon: <path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10" />,
  },
];

const PILLS = [
  { id: "night", text: "Midnight replay", pos: "top-[6%] right-0" },
  { id: "morning", text: "6 AM live batch", pos: "top-[62%] right-0" },
  { id: "afternoon", text: "2 PM recap", pos: "bottom-[10%] left-[2%]" },
  { id: "evening", text: "9 PM batch", pos: "top-[26%] left-0" },
];

const CX = 200;
const R_OUT = 150;
const R_IN = 102;
const GAP = 1.6; // degrees of gap between segments

function polar(r, deg) {
  const a = ((deg - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CX + r * Math.sin(a)];
}

function arcPath(from, to) {
  const a0 = from + GAP;
  const a1 = to - GAP;
  const [ox0, oy0] = polar(R_OUT, a0);
  const [ox1, oy1] = polar(R_OUT, a1);
  const [ix1, iy1] = polar(R_IN, a1);
  const [ix0, iy0] = polar(R_IN, a0);
  return `M${ox0} ${oy0} A${R_OUT} ${R_OUT} 0 0 1 ${ox1} ${oy1} L${ix1} ${iy1} A${R_IN} ${R_IN} 0 0 0 ${ix0} ${iy0} Z`;
}

function Donut({ activeId, setActiveId }) {
  const paths = useMemo(
    () =>
      SEGMENTS.map((s) => {
        const mid = (s.from + s.to) / 2;
        const [dx, dy] = polar(9, mid).map((v) => v - CX);
        return { ...s, d: arcPath(s.from, s.to), dx, dy };
      }),
    []
  );
  const active = SEGMENTS.find((s) => s.id === activeId);

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="group" aria-label="24 hour study schedule">
      {/* dotted outer ring + soft halo */}
      <circle cx={CX} cy={CX} r="190" fill="none" stroke="#2f5bea" strokeOpacity="0.2" strokeDasharray="1.5 6" strokeLinecap="round" />
      <circle cx={CX} cy={CX} r="166" fill="#f3f7ff" stroke="#fbbf24" strokeOpacity="0.5" />

      {paths.map((s) => {
        const isActive = s.id === activeId;
        const dim = activeId && !isActive;
        return (
          <path
            key={s.id}
            d={s.d}
            tabIndex={0}
            role="button"
            aria-label={`${s.label} ${s.range}`}
            onMouseEnter={() => setActiveId(s.id)}
            onFocus={() => setActiveId(s.id)}
            onClick={() => setActiveId(s.id)}
            style={{
              fill: isActive ? s.color : s.soft,
              opacity: dim ? 0.55 : 1,
              transform: isActive ? `translate(${s.dx}px, ${s.dy}px)` : "translate(0,0)",
              transition: "all 350ms cubic-bezier(0.3, 1.3, 0.5, 1)",
              cursor: "pointer",
              outline: "none",
            }}
            stroke="#ffffff"
            strokeWidth="1.5"
          />
        );
      })}

      {/* centre disc */}
      <circle cx={CX} cy={CX} r="88" fill="#fff" stroke="#fbbf24" strokeOpacity="0.6" strokeWidth="2" />
      <circle cx={CX} cy={CX} r="80" fill="none" stroke="#2f5bea" strokeOpacity="0.15" />

      <g textAnchor="middle" fontFamily="inherit">
        {active ? (
          <>
            <text x={CX} y={CX - 4} fontSize="30" fontWeight="800" fill="#0a2472">{active.label}</text>
            <text x={CX} y={CX + 22} fontSize="12" fontWeight="700" fill="#b45309" letterSpacing="1.5">
              {active.range.toUpperCase()}
            </text>
          </>
        ) : (
          <>
            <text x={CX} y={CX + 4} fontSize="38" fontWeight="800" fill="#1d3fd1">24/7</text>
            <text x={CX} y={CX + 26} fontSize="11" fontWeight="700" fill="#64748b" letterSpacing="2.5">ALWAYS ON</text>
          </>
        )}
      </g>
    </svg>
  );
}

export default function StudyAnytime({
  title = ["Study when your", "brain is ready"],
  subtitle = "Degree built around your life. Not a fixed timetable.",
}) {
  const [activeId, setActiveId] = useState(null);

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white to-blue-50/60 text-blue-950">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap');
        .study-font { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
      `}</style>

      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

      <div className="study-font relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_1.05fr] lg:px-10">
        {/* left: copy + feature cards */}
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-[42px]">
            <span className="text-blue-700">{title[0]}</span>
            <br />
            <span className="text-[#F7C948]">{title[1]}</span>
          </h2>
          <p className="mt-3 text-[15px] text-slate-600">{subtitle}</p>

          <ul className="mt-8 space-y-3">
            {FEATURES.map((f) => {
              const on = activeId === f.id;
              return (
                <li key={f.title}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(f.id)}
                    onFocus={() => setActiveId(f.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onBlur={() => setActiveId(null)}
                    className={`flex w-full items-center gap-4 rounded-2xl border bg-white p-4 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      on
                        ? "translate-x-1 border-amber-400 shadow-[0_10px_28px_rgba(245,184,0,0.25)]"
                        : "border-blue-100 shadow-[0_4px_14px_rgba(29,78,216,0.06)]"
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        on ? "bg-blue-700 text-[#F7C948]" : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {f.icon}
                      </svg>
                    </span>
                    <span>
                      <span className="block text-[14px] font-bold text-blue-950">{f.title}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">{f.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* right: donut */}
        <div>
          <div
            className="relative mx-auto aspect-square w-full max-w-120"
            onMouseLeave={() => setActiveId(null)}
          >
            <span className="absolute left-1/2 top-0 -translate-x-1/2 text-[12px] font-bold text-slate-500">12 AM</span>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[12px] font-bold text-blue-500">12 PM</span>
            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[12px] font-bold text-blue-600">6 PM</span>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[12px] font-bold text-[#F7C948]">6 AM</span>

            <div className="absolute inset-[7%] drop-shadow-[0_20px_30px_rgba(29,78,216,0.15)]">
              <Donut activeId={activeId} setActiveId={setActiveId} />
            </div>

            {PILLS.map((p) => {
              const seg = SEGMENTS.find((s) => s.id === p.id);
              const on = activeId === p.id;
              return (
                <button
                  key={p.text}
                  type="button"
                  onMouseEnter={() => setActiveId(p.id)}
                  onFocus={() => setActiveId(p.id)}
                  className={`absolute ${p.pos} rounded-full border bg-white px-3.5 py-1.5 text-[12px] font-bold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    on ? "scale-110 border-amber-400 shadow-[0_8px_22px_rgba(245,184,0,0.35)]" : "border-blue-100 shadow-md"
                  }`}
                  style={{ color: on ? "#0a2472" : seg.color === "#fbbf24" ? "#b45309" : seg.color }}
                >
                  {p.text}
                </button>
              );
            })}
          </div>

          {/* legend */}
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {SEGMENTS.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(s.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(s.id)}
                  onBlur={() => setActiveId(null)}
                  className={`flex items-center gap-2 rounded-md px-1 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    activeId === s.id ? "text-blue-950" : "text-slate-600"
                  }`}
                >
                  <span className="h-3.5 w-3.5 rounded-sm" style={{ background: s.color }} />
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}