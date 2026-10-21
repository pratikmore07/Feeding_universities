import { useMemo, useState } from "react";

const logoUrl = (domain) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

const make = (category, list) =>
  list.map(([name, domain]) => ({ name, category, logo: logoUrl(domain) }));

const companies = [
  ...make("IT & Consulting", [
    ["TCS", "tcs.com"],
    ["Infosys", "infosys.com"],
    ["Wipro", "wipro.com"],
    ["HCLTech", "hcltech.com"],
    ["Tech Mahindra", "techmahindra.com"],
    ["Cognizant", "cognizant.com"],
    ["Accenture", "accenture.com"],
    ["Capgemini", "capgemini.com"],
    ["IBM", "ibm.com"],
    ["Deloitte", "deloitte.com"],
    ["EY", "ey.com"],
    ["KPMG", "kpmg.com"],
    ["PwC", "pwc.com"],
    ["LTIMindtree", "ltimindtree.com"],
    ["Mphasis", "mphasis.com"],
    ["Persistent Systems", "persistent.com"],
    ["Coforge", "coforge.com"],
    ["Hexaware", "hexaware.com"],
    ["Zensar", "zensar.com"],
    ["Birlasoft", "birlasoft.com"],
    ["Oracle", "oracle.com"],
    ["SAP", "sap.com"],
    ["Dell Technologies", "dell.com"],
    ["Cisco", "cisco.com"],
    ["Adobe", "adobe.com"],
  ]),
  ...make("Banking & Finance", [
    ["HDFC Bank", "hdfcbank.com"],
    ["ICICI Bank", "icicibank.com"],
    ["Axis Bank", "axisbank.com"],
    ["Kotak Mahindra Bank", "kotak.com"],
    ["SBI", "sbi.co.in"],
    ["Bajaj Finserv", "bajajfinserv.in"],
    ["Paytm", "paytm.com"],
    ["Yes Bank", "yesbank.in"],
    ["IndusInd Bank", "indusind.com"],
    ["Bank of Baroda", "bankofbaroda.in"],
    ["PNB", "pnbindia.in"],
    ["IDFC First Bank", "idfcfirstbank.com"],
    ["HDFC Life", "hdfclife.com"],
    ["ICICI Prudential", "iciciprulife.com"],
    ["LIC", "licindia.in"],
    ["Tata AIG", "tataaig.com"],
    ["PhonePe", "phonepe.com"],
    ["Razorpay", "razorpay.com"],
    ["Muthoot Finance", "muthootfinance.com"],
    ["Policybazaar", "policybazaar.com"],
  ]),
  ...make("E-commerce & Internet", [
    ["Amazon", "amazon.in"],
    ["Flipkart", "flipkart.com"],
    ["Google", "google.com"],
    ["Microsoft", "microsoft.com"],
    ["Zomato", "zomato.com"],
    ["Swiggy", "swiggy.com"],
    ["Myntra", "myntra.com"],
    ["Meesho", "meesho.com"],
    ["Nykaa", "nykaa.com"],
    ["BigBasket", "bigbasket.com"],
    ["Ola", "olacabs.com"],
    ["Uber", "uber.com"],
    ["Info Edge (Naukri)", "infoedge.in"],
    ["MakeMyTrip", "makemytrip.com"],
    ["Urban Company", "urbancompany.com"],
  ]),
  ...make("Telecom, FMCG & Auto", [
    ["Airtel", "airtel.in"],
    ["Jio", "jio.com"],
    ["Vodafone Idea", "myvi.in"],
    ["Reliance", "ril.com"],
    ["Tata Group", "tata.com"],
    ["Hindustan Unilever", "hul.co.in"],
    ["Adani", "adani.com"],
    ["Mahindra", "mahindra.com"],
    ["ITC", "itcportal.com"],
    ["Nestlé India", "nestle.in"],
    ["Procter & Gamble", "pg.com"],
    ["Britannia", "britannia.co.in"],
    ["Dabur", "dabur.com"],
    ["Asian Paints", "asianpaints.com"],
    ["Godrej", "godrej.com"],
    ["Larsen & Toubro", "larsentoubro.com"],
    ["Aditya Birla Group", "adityabirla.com"],
    ["Bajaj Auto", "bajajauto.com"],
    ["Maruti Suzuki", "marutisuzuki.com"],
    ["Hero MotoCorp", "heromotocorp.com"],
  ]),
  ...make("BPO & Services", [
    ["Genpact", "genpact.com"],
    ["Concentrix", "concentrix.com"],
    ["Teleperformance", "teleperformance.com"],
    ["WNS", "wns.com"],
    ["EXL", "exlservice.com"],
    ["Firstsource", "firstsource.com"],
    ["Startek", "startek.com"],
    ["Sutherland", "sutherlandglobal.com"],
  ]),
  ...make("Healthcare & Engineering", [
    ["Apollo Hospitals", "apollohospitals.com"],
    ["Sun Pharma", "sunpharma.com"],
    ["Cipla", "cipla.com"],
    ["Dr. Reddy's", "drreddys.com"],
    ["Fortis", "fortishealthcare.com"],
    ["Delhivery", "delhivery.com"],
    ["Blue Dart", "bluedart.com"],
    ["DHL", "dhl.com"],
    ["Siemens", "siemens.com"],
    ["Bosch", "bosch.com"],
    ["Honeywell", "honeywell.com"],
    ["Schneider Electric", "se.com"],
  ]),
];

const categories = ["All", ...new Set(companies.map((c) => c.category))];

// Repeat a short list until it is long enough to scroll without gaps
const fill = (list, min = 14) => {
  if (list.length === 0) return [];
  let out = [...list];
  while (out.length < min) out = [...out, ...list];
  return out;
};

function Logo({ company }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      title={`${company.name} · ${company.category}`}
      className="flex h-20 w-52 shrink-0 items-center gap-3 rounded-2xl border border-blue-100 bg-white px-4 shadow-sm shadow-blue-900/5 transition-colors hover:border-yellow-400"
    >
      {failed ? (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">
          {company.name.slice(0, 2)}
        </span>
      ) : (
        <img
          src={company.logo}
          alt={`${company.name} logo`}
          width={40}
          height={40}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-10 w-10 shrink-0 object-contain"
        />
      )}
      <span className="truncate text-sm font-semibold text-blue-950">
        {company.name}
      </span>
    </div>
  );
}

function Row({ items, reverse = false, seconds = 70 }) {
  const loop = [...items, ...items]; // duplicated so -50% loops seamlessly
  return (
    <div className="rec-row overflow-hidden">
      <div
        className={`rec-track flex w-max gap-4 ${reverse ? "rec-reverse" : ""}`}
        style={{ animationDuration: `${seconds}s` }}
      >
        {loop.map((c, i) => (
          <Logo key={`${c.name}-${i}`} company={c} />
        ))}
      </div>
    </div>
  );
}

export default function RecruitersSection() {
  const [active, setActive] = useState("All");

  const visible = useMemo(
    () =>
      active === "All"
        ? companies
        : companies.filter((c) => c.category === active),
    [active],
  );

  const split = visible.length >= 16;
  const half = Math.ceil(visible.length / 2);
  const rows = split
    ? [fill(visible.slice(0, half), 12), fill(visible.slice(half), 12)]
    : [fill(visible)];

  return (
    <section className="relative overflow-hidden bg-white py-20">
      <style>{`
        @keyframes rec-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .rec-track { animation: rec-scroll linear infinite; }
        .rec-reverse { animation-direction: reverse; }
        .rec-row:hover .rec-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .rec-track { animation: none; } }
      `}</style>

      {/* soft blue and yellow shades */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-yellow-100/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-[#0B1B46] sm:text-3xl md:text-4xl lg:text-5xl">
            Top companies hire <br></br> from{" "}
            <span className="bg-linear-to-r from-[#2C5CF6] via-[#9294C0] to-[#E8A83E] bg-clip-text text-transparent">
              our campus
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600">
            {companies.length} recruiters across IT, finance, e-commerce, FMCG,
            services and healthcare.
          </p>
        </div>

        {/* category filter */}
        <div
          className="mt-9 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter recruiters by sector"
        >
          {categories.map((cat) => {
            const on = cat === active;
            const count =
              cat === "All"
                ? companies.length
                : companies.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                  on
                    ? "bg-blue-700 text-white shadow-md shadow-blue-700/25"
                    : "bg-blue-50 text-blue-800 hover:bg-yellow-100"
                }`}
              >
                {cat}
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-xs ${on ? "bg-yellow-300 text-blue-950" : "bg-white text-blue-700"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* carousel; key restarts the animation when the filter changes */}
      <div key={active} className="relative mt-12 space-y-4">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-white to-transparent"
          aria-hidden="true"
        />
        {rows.map((items, i) => (
          <Row
            key={i}
            items={items}
            reverse={i === 1}
            seconds={i === 0 ? 70 : 85}
          />
        ))}
      </div>
    </section>
  );
}
