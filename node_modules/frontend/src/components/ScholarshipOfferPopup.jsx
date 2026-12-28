import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, X } from "lucide-react";

export default function ScholarshipOfferPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsOpen(true), 1200);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-80 flex items-start justify-center overflow-y-auto bg-slate-950/60 px-3 pb-6 pt-32 backdrop-blur-sm sm:px-6 sm:pt-36"
      onClick={() => setIsOpen(false)}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="scholarship-offer-title"
        className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/60 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#F7C948]/35 blur-3xl"
        />
        <div className="relative flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF5D1] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#8A6100]">
            <GraduationCap className="h-4 w-4" />
            Scholarship offer
          </span>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close scholarship offer"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <h2
          id="scholarship-offer-title"
          className="relative mt-5 text-2xl font-extrabold leading-tight text-[#0B2A6F] sm:text-3xl"
        >
          Get up to 50% scholarship on your online degree
        </h2>
        <p className="relative mt-3 text-sm leading-relaxed text-[#5B6784] sm:text-base">
          Check your eligibility for the current intake. Scholarship
          availability and award amounts vary by university and program.
        </p>
        <Link
          to="/counselling#counselling-form"
          onClick={() => setIsOpen(false)}
          className="relative mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFC629] px-5 py-3.5 text-sm font-bold text-[#0B2A6F] shadow-[0_10px_24px_-12px_rgba(138,97,0,0.7)] transition hover:-translate-y-0.5 hover:bg-[#FFD34F] focus:outline-none focus:ring-4 focus:ring-[#FFC629]/30 sm:w-auto"
        >
          Apply now <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
