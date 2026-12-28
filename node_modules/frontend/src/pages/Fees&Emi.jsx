import { useState } from "react";
import { Link } from "react-router-dom";
import CounsellingButton from "../components/CounsellingButton";

const courseData = [
  {
    id: "MBA",
    name: "Online MBA",
    category: "Management",
    duration: "Typically 2 years",
    eligibility: "Bachelor's degree; criteria vary by university",
    description:
      "Build advanced business, leadership and management knowledge with flexible online study.",
  },
  {
    id: "MCA",
    name: "Online MCA",
    category: "Technology",
    duration: "Typically 2 years",
    eligibility: "Bachelor's degree; maths and bridge rules vary",
    description:
      "Develop computing and software skills through a postgraduate computer applications program.",
  },
  {
    id: "M.Com",
    name: "Online M.Com",
    category: "Commerce",
    duration: "Typically 2 years",
    eligibility: "Bachelor's degree; criteria vary by university",
    description:
      "Advance your knowledge of commerce, finance, accounting and related business fields.",
  },
  {
    id: "MA",
    name: "Online MA",
    category: "Arts & Humanities",
    duration: "Typically 2 years",
    eligibility: "Bachelor's degree; subject rules vary",
    description:
      "Explore advanced humanities and social-science study through a flexible master's program.",
  },
  {
    id: "BBA",
    name: "Online BBA",
    category: "Management",
    duration: "Typically 3 years",
    eligibility: "Class 12 or equivalent; criteria vary by university",
    description:
      "Build an undergraduate foundation in business administration and management.",
  },
  {
    id: "BCA",
    name: "Online BCA",
    category: "Technology",
    duration: "Typically 3 years",
    eligibility: "Class 12 or equivalent; maths rules vary",
    description:
      "An online Bachelor of Computer Applications program designed for students who want to build a career in software and technology.",
  },
  {
    id: "B.Com",
    name: "Online B.Com",
    category: "Commerce",
    duration: "Typically 3 years",
    eligibility: "Class 12 or equivalent; criteria vary by university",
    description:
      "Build a strong foundation in accounting, finance, business and commerce through flexible online learning.",
  },
  {
    id: "BA",
    name: "Online BA",
    category: "Arts & Humanities",
    duration: "Typically 3 years",
    eligibility: "Class 12 or equivalent; criteria vary by university",
    description:
      "Study humanities and social sciences with a flexible undergraduate degree.",
  },
];

const FeesAndEmi = () => {
  const [selectedCourseId, setSelectedCourseId] = useState("BCA");
  const course =
    courseData.find((item) => item.id === selectedCourseId) || courseData[5];

  return (
    <main>
      <section className="bg-blue-700 py-20 text-white">
        <div className="container-main">
          <span className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-bold text-slate-900">
            Fees &amp; EMI
          </span>
          <h1 className="mt-6 text-4xl font-black sm:text-5xl">
            Compare fees for online degree programs
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-blue-100">
            Explore the available courses and get clear guidance on tuition,
            instalments and EMI. Fees and payment options depend on the
            university, program and intake.
          </p>
        </div>
      </section>

      <section className="container-main py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <label
              htmlFor="fees-course"
              className="text-sm font-bold text-slate-800"
            >
              Select a program
            </label>
            <select
              id="fees-course"
              value={selectedCourseId}
              onChange={(event) => setSelectedCourseId(event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
            >
              {courseData.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <div className="mt-6 flex flex-wrap gap-2">
              {courseData.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCourseId(item.id)}
                  aria-pressed={selectedCourseId === item.id}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    selectedCourseId === item.id
                      ? "border-blue-700 bg-blue-700 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-blue-500"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </aside>

          <div className="rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-8">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-700">
              {course.category}
            </span>
            <h2 className="mt-4 text-3xl font-black text-slate-900">
              {course.name} fees and EMI
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {course.description}
            </p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Typical duration
                </dt>
                <dd className="mt-1 font-bold text-slate-900">
                  {course.duration}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Typical eligibility
                </dt>
                <dd className="mt-1 font-bold text-slate-900">
                  {course.eligibility}
                </dd>
              </div>
              <div className="rounded-xl bg-blue-50 p-4 sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                  Tuition fees
                </dt>
                <dd className="mt-1 font-bold text-slate-900">
                  Varies by university, specialization and intake
                </dd>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Check the university's current fee schedule and total payable
                  amount, including any exam, registration or technology fees.
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 p-4 sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                  EMI and instalments
                </dt>
                <dd className="mt-1 font-bold text-slate-900">
                  Availability and terms differ by institution
                </dd>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Confirm interest, processing charges, instalment dates and
                  refund terms directly with the university or finance partner.
                </p>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={`/compare?type=programs&programs=${encodeURIComponent(course.id)}`}
                className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                Compare programs
              </Link>
              <Link
                to="/universities"
                className="inline-flex items-center justify-center rounded-xl border border-blue-700 px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Find a university
              </Link>
              <CounsellingButton />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FeesAndEmi;