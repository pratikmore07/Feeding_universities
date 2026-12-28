import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import BrochureForm from "../components/forms/BrochureForm";
import { getUniversityBrochures } from "../data/universityBrochures";

const universityPhotoAssets = import.meta.glob(
  "../assets/University Photo/optimized/*",
  { eager: true, import: "default", query: "?url" },
);
const universityLogoAssets = import.meta.glob(
  "../assets/University Logo/*",
  { eager: true, import: "default", query: "?url" },
);
const UNIVERSITY_PHOTO_FILES = {
  "amity-university-online": "1. Amity University.jpg",
  "manipal-university-online": "3. Manipal University Jaipur (MUJ).jpeg",
  "chandigarh-university-online": "6. Chandigarh University.jpeg",
  "lovely-professional-university-online": "2. LPU Online.jpg",
  "jain-university-online": "7. JAIN University.jpeg",
  "nmims-online": "5. NMIMS University.jpeg",
  "dy-patil-university-online": "8. DY Patil University.jpg",
  "sharda-university-online": "15 Sharda University.jpeg",
  "uttaranchal-university-online": "17 Uttaranchal University.jpeg",
  "upes-online": "14 UPES.jpeg",
  "kurukshetra-university-online": "26 Kurukshetra University.jpg",
  "vivekananda-global-university-online":
    "31 Vivekananda Global University.jpg",
  "sikkim-manipal-university-online": "9 Sikkim Manipal University.jpeg",
  "parul-university-online": "30 Parul University.jpg",
  "gla-university-online": "18 GLA University.jpeg",
  "galgotias-university-online": "32 Galgotias University.jpeg",
  "andhra-university-online": "23 Andhra University .jpg",
  "jamia-hamdard-online": "27 Jamia Hamdard.jpg",
  "bharathidasan-university-online": "21 Bharathidasan University.jpeg",
  "vit-university": "10 Vellore Institute of Technology (VIT).jpeg",
  "srm-university": "11. SRM University.jpeg",
  "amrita-vishwa-vidyapeetham": "12. Amrita Vishwa Vidyapeetham.jpeg",
  ignou: "13 IGNOU.jpg",
  "bharati-vidyapeeth": "16 Bharati Vidyapeeth.jpg",
  "vignans-foundation":
    "19 Vignan's Foundation for Science, Technology and Research.jpeg",
  "mizoram-university": "22 Mizoram University.jpeg",
  "guru-ghasidas-university": "24 Guru Ghasidas Vishwavidyalaya (GGU).jpg",
  "manav-rachna-online": "Manav Rachna University.jpg",
  "mangalayatan-university-online": "16. Mangalayatan University .jpg",
  "aligarh-muslim-university-online": "20. Aligarh University.jpg",
  "guru-nanak-dev-university-online": "24. Guru Nanak Dev University.jpeg",
  "dr-mgr-educational-and-research-institute-online":
    "22. Dr. M.G.R. Educational and Research Institute Online.jpeg",
};
const UNIVERSITY_LOGO_FILES = {
  "amity-university-online": "1. Amity_University_logo.png",
  "manipal-university-online": "2. Manipal University Online.png",
  "chandigarh-university-online": "3. Chandigarh University Online.jpeg",
  "lovely-professional-university-online":
    "4. Lovely Professional University.png",
  "jain-university-online": "5. Jain University Online.jpg",
  "nmims-online": "6. NMIMS Online.png",
  "dy-patil-university-online": "7. DY Patil University Online.png",
  "sharda-university-online": "8.  Sharda University .jpeg",
  "uttaranchal-university-online": "9. Uttaranchal University Online.jpeg",
  "upes-online": "10. UPES Online.png",
  "kurukshetra-university-online": "11. Kurukshetra University Online .jpeg",
  "vivekananda-global-university-online":
    "12. Vivekananda Global University.jpeg",
  "manav-rachna-online": "13 Manav Rachna Online.png",
  "sikkim-manipal-university-online":
    "14. Sikkim Manipal University Online.jpg",
  "parul-university-online": "15. Parul University Online.jpg",
  "mangalayatan-university-online": "16. Mangalayatan University Online .jpg",
  "gla-university-online": "17. GLA University Online.png",
  "galgotias-university-online": "18. Galgotias University Online.jpg",
  "andhra-university-online": "19. Andhra University Online.jpeg",
  "aligarh-muslim-university-online":
    "20.  Aligarh Muslim University Online.png",
  "jamia-hamdard-online": "21. Jamia Hamdard Online.png",
  "guru-nanak-dev-university-online": "22. Guru Nanak Dev University Online.png",
  "bharathidasan-university-online":
    "23. Bharathidasan University Online.jpeg",
  "dr-mgr-educational-and-research-institute-online":
    "24. Dr. M.G.R. Educational and Research Institute Online.jpeg",
  "vit-university": "25. Vellore Institute of Technology (VIT).jpeg",
  "srm-university": "26. SRM University.jpeg",
  "amrita-vishwa-vidyapeetham": "27. Amrita Vishwa Vidyapeetham .png",
  ignou: "28. IGNOU.jpeg",
  "bharati-vidyapeeth": "29. Bharati Vidyapeeth.jpeg",
  "vignans-foundation":
    "30. Vignan_s Foundation for Science, Technology and Research.png",
  "mizoram-university": "31. Mizoram University.png",
  "guru-ghasidas-university": "32. Guru Ghasidas Vishwavidyalaya (GGU).png",
};
const PROGRAM_FILTER_OPTIONS = [
  "MBA",
  "MCA",
  "M.Com",
  "MA",
  "M.Sc. Mathematics",
  "M.Sc. Applied Mathematics",
  "MSW",
  "BBA",
  "BCA",
  "B.Com",
  "B.Com (Hons.)",
  "BA",
  "MA English",
  "MA Political Science",
  "MA Mass Communication",
  "MA History",
  "MA Journalism & Mass Communication",
  "MA Education",
  "MA Public Administration",
];

function getUniversityPhoto(id) {
  const filename = UNIVERSITY_PHOTO_FILES[id];
  if (!filename) {
    return undefined;
  }

  const exactPath = `../assets/University Photo/optimized/${filename}`;
  if (universityPhotoAssets[exactPath]) {
    return universityPhotoAssets[exactPath];
  }
  const baseName = filename.replace(/\.(jpe?g)$/i, "");
  return universityPhotoAssets[
    `../assets/University Photo/optimized/${baseName}.800.jpg`
  ];
}

function getUniversityLogo(id) {
  const filename = UNIVERSITY_LOGO_FILES[id];
  return filename
    ? universityLogoAssets[`../assets/University Logo/${filename}`]
    : undefined;
}

function getUniversityPhotoSrcSet(id) {
  const image = getUniversityPhoto(id);
  const filename = UNIVERSITY_PHOTO_FILES[id];
  const optimizedFilename = filename
    ? `../assets/University Photo/optimized/${filename.replace(/\.(jpe?g)$/i, "")}.800.jpg`
    : undefined;
  return image && optimizedFilename && universityPhotoAssets[optimizedFilename]
    ? `${image} 800w`
    : undefined;
}

const COUNSELLING_PATH = "/counselling";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@400;500;600;700&display=swap');

.fu-root {
  font-family: 'Instrument Sans', system-ui, sans-serif;
}

.fu-root h1,
.fu-root h2,
.fu-root h3,
.fu-display {
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  letter-spacing: -0.02em;
}

@keyframes fu-fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fu-float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-6px);
  }
}

.fu-animate-up {
  animation: fu-fade-up 0.65s ease-out both;
}

.fu-float {
  animation: fu-float 4s ease-in-out infinite;
}

.fu-delay-1 {
  animation-delay: 100ms;
}

.fu-delay-2 {
  animation-delay: 200ms;
}

.fu-delay-3 {
  animation-delay: 300ms;
}

@media (prefers-reduced-motion: reduce) {
  .fu-root *,
  .fu-animate-up,
  .fu-float {
    animation: none !important;
    transition: none !important;
  }
}
`;

const labelCls = "mb-1.5 block text-xs font-bold text-[#0B2A6F]";

const controlCls =
  "w-full rounded-xl border border-[#D9E3F7] bg-white px-3.5 py-2.5 text-sm text-[#0F1B3D] outline-none transition placeholder:text-[#8A96B2] focus:border-[#1F4FD8] focus:ring-4 focus:ring-[#1F4FD8]/15";

const wrapCls = "mx-auto w-full max-w-[1240px] px-4 sm:px-6";

const primaryButtonCls =
  "inline-flex items-center justify-center rounded-xl bg-[#1F4FD8] px-5 py-3 text-sm font-semibold text-white shadow-[inset_0_-2px_0_rgba(11,42,111,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0B2A6F] hover:shadow-[0_14px_30px_-15px_rgba(11,42,111,0.65)] focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/20";

const secondaryButtonCls =
  "inline-flex items-center justify-center rounded-xl border border-[#D9E3F7] bg-white px-5 py-3 text-sm font-semibold text-[#0B2A6F] shadow-[inset_0_0_0_1px_rgba(31,79,216,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#1F4FD8] hover:bg-[#EAF1FF] hover:shadow-[0_12px_26px_-14px_rgba(11,42,111,0.5)] focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/20";

const compareButtonCls =
  "inline-flex items-center justify-center rounded-xl border border-[#E2B200] bg-[#FFC629] px-4 py-2.5 text-sm font-bold text-[#0B2A6F] shadow-[inset_0_-2px_0_rgba(138,97,0,0.12)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#FFD34F] hover:shadow-[0_12px_26px_-14px_rgba(138,97,0,0.65)] focus:outline-none focus:ring-4 focus:ring-[#FFC629]/30";

/* =========================================================
   UNIVERSITY DIRECTORY DATA
========================================================= */

const UNIVERSITIES = [
  {
    id: "amity-university-online",
    name: "Amity University Online",
    city: "Noida, Uttar Pradesh",
    state: "Uttar Pradesh",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "above2",
  },
  {
    id: "manipal-university-online",
    name: "Manipal University Online",
    city: "Jaipur, Rajasthan",
    state: "Rajasthan",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "chandigarh-university-online",
    name: "Chandigarh University Online",
    city: "Mohali, Punjab",
    state: "Punjab",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "lovely-professional-university-online",
    name: "Lovely Professional University Online",
    city: "Phagwara, Punjab",
    state: "Punjab",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A++",
    feeBand: "1to2",
  },
  {
    id: "jain-university-online",
    name: "Jain University Online",
    city: "Bengaluru, Karnataka",
    state: "Karnataka",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A++",
    feeBand: "above2",
  },
  {
    id: "nmims-online",
    name: "NMIMS Online",
    city: "Mumbai, Maharashtra",
    state: "Maharashtra",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "above2",
  },
  {
    id: "dy-patil-university-online",
    name: "DY Patil University Online",
    city: "Pune, Maharashtra",
    state: "Maharashtra",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "Check options",
    naac: "A+",
    feeBand: "above2",
  },
  {
    id: "sharda-university-online",
    name: "Sharda University Online",
    city: "Greater Noida, Uttar Pradesh",
    state: "Uttar Pradesh",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "uttaranchal-university-online",
    name: "Uttaranchal University Online",
    city: "Dehradun, Uttarakhand",
    state: "Uttarakhand",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "upes-online",
    name: "UPES Online",
    city: "Dehradun, Uttarakhand",
    state: "Uttarakhand",
    type: "Private University",
    programs: ["MBA", "BBA", "MCA", "BCA", "B.Com (Hons.)"],
    emi: "May be available",
    naac: "A",
    feeBand: "above2",
  },
  {
    id: "kurukshetra-university-online",
    name: "Kurukshetra University Online",
    city: "Kurukshetra, Haryana",
    state: "Haryana",
    type: "State University",
    programs: [
      "BA",
      "BBA",
      "B.Com",
      "MBA",
      "MCA",
      "M.Com",
      "M.Sc. Mathematics",
      "MA English",
      "MA Political Science",
      "MA Mass Communication",
      "MA History",
    ],
    emi: "Check options",
    naac: "A+",
    feeBand: "under1",
  },
  {
    id: "vivekananda-global-university-online",
    name: "Vivekananda Global University Online",
    city: "Jaipur, Rajasthan",
    state: "Rajasthan",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "manav-rachna-online",
    name: "Manav Rachna Online",
    city: "Faridabad, Haryana",
    state: "Haryana",
    type: "Deemed-to-be University",
    programs: ["MBA", "BBA", "BCA", "MCA", "M.Com", "MA English"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "sikkim-manipal-university-online",
    name: "Sikkim Manipal University Online",
    city: "Gangtok, Sikkim",
    state: "Sikkim",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "parul-university-online",
    name: "Parul University Online",
    city: "Vadodara, Gujarat",
    state: "Gujarat",
    type: "Private University",
    programs: [
      "BA",
      "BBA",
      "BCA",
      "MBA",
      "MCA",
      "M.Com",
      "M.Sc. Applied Mathematics",
      "MSW",
      "MA",
    ],
    emi: "Check options",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "mangalayatan-university-online",
    name: "Mangalayatan University Online",
    city: "Aligarh, Uttar Pradesh",
    state: "Uttar Pradesh",
    type: "Private University",
    programs: [
      "BA",
      "BBA",
      "BCA",
      "MBA",
      "MBA Plus",
      "MCA",
      "M.Com",
      "M.Sc. Mathematics",
      "MA English",
      "MA Political Science",
      "MA Journalism & Mass Communication",
      "MA Education",
      "MA Public Administration",
    ],
    emi: "May be available",
    naac: "A+",
    feeBand: "under1",
  },
  {
    id: "gla-university-online",
    name: "GLA University Online",
    city: "Mathura, Uttar Pradesh",
    state: "Uttar Pradesh",
    type: "Private University",
    programs: ["MBA", "MCA", "BBA", "BCA", "B.Com (Hons.)"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "galgotias-university-online",
    name: "Galgotias University Online",
    city: "Greater Noida, Uttar Pradesh",
    state: "Uttar Pradesh",
    type: "Private University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "andhra-university-online",
    name: "Andhra University Online",
    city: "Visakhapatnam, Andhra Pradesh",
    state: "Andhra Pradesh",
    type: "State University",
    programs: ["MBA", "MCA"],
    emi: "Check options",
    naac: "A",
    feeBand: "under1",
  },
  {
    id: "aligarh-muslim-university-online",
    name: "Aligarh Muslim University Online",
    city: "Aligarh, Uttar Pradesh",
    state: "Uttar Pradesh",
    type: "Central University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "under1",
  },
  {
    id: "jamia-hamdard-online",
    name: "Jamia Hamdard Online",
    city: "New Delhi",
    state: "Delhi",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "guru-nanak-dev-university-online",
    name: "Guru Nanak Dev University Online",
    city: "Amritsar, Punjab",
    state: "Punjab",
    type: "State University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "under1",
  },
  {
    id: "bharathidasan-university-online",
    name: "Bharathidasan University Online",
    city: "Tiruchirappalli, Tamil Nadu",
    state: "Tamil Nadu",
    type: "State University",
    programs: ["MBA", "MCA"],
    emi: "Check options",
    naac: "A+",
    feeBand: "under1",
  },
  {
    id: "dr-mgr-educational-and-research-institute-online",
    name: "Dr. M.G.R. Educational and Research Institute Online",
    city: "Chennai, Tamil Nadu",
    state: "Tamil Nadu",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "vit-university",
    name: "Vellore Institute of Technology (VIT)",
    city: "Vellore, Tamil Nadu",
    state: "Tamil Nadu",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A++",
    feeBand: "above2",
  },
  {
    id: "srm-university",
    name: "SRM University",
    city: "Chennai, Tamil Nadu",
    state: "Tamil Nadu",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A++",
    feeBand: "above2",
  },
  {
    id: "amrita-vishwa-vidyapeetham",
    name: "Amrita Vishwa Vidyapeetham",
    city: "Coimbatore, Tamil Nadu",
    state: "Tamil Nadu",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A++",
    feeBand: "above2",
  },
  {
    id: "ignou",
    name: "IGNOU",
    city: "New Delhi",
    state: "Delhi",
    type: "Central University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A++",
    feeBand: "under1",
  },
  {
    id: "bharati-vidyapeeth",
    name: "Bharati Vidyapeeth",
    city: "Pune, Maharashtra",
    state: "Maharashtra",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "vignans-foundation",
    name: "Vignan's Foundation for Science, Technology and Research",
    city: "Guntur, Andhra Pradesh",
    state: "Andhra Pradesh",
    type: "Deemed-to-be University",
    programs: ["MBA", "MCA"],
    emi: "May be available",
    naac: "A+",
    feeBand: "1to2",
  },
  {
    id: "mizoram-university",
    name: "Mizoram University",
    city: "Aizawl, Mizoram",
    state: "Mizoram",
    type: "Central University",
    programs: ["MBA", "MCA"],
    emi: "Check options",
    naac: "A",
    feeBand: "under1",
  },
  {
    id: "guru-ghasidas-university",
    name: "Guru Ghasidas Vishwavidyalaya (GGU)",
    city: "Bilaspur, Chhattisgarh",
    state: "Chhattisgarh",
    type: "Central University",
    programs: ["MBA", "MCA"],
    emi: "Check options",
    naac: "A",
    feeBand: "under1",
  },
].map((university) => ({
  ...university,
  programs: Array.from(
    new Set([
      ...university.programs,
      ...getUniversityBrochures(university.id)
        .map(({ course }) => course)
        .filter((course) => PROGRAM_FILTER_OPTIONS.includes(course)),
    ]),
  ),
  image: getUniversityPhoto(university.id),
  imageSrcSet: getUniversityPhotoSrcSet(university.id),
  logo: getUniversityLogo(university.id),
}));

/* =========================================================
   DETAILS DATA
========================================================= */

const DEFAULT_FAQ = [
  {
    q: "How long does an online program take?",
    a: "The usual nominal duration depends on the degree (many bachelor's programs are three years and master's programs are two years). Confirm the exact semester plan and maximum completion period for your chosen course and intake.",
  },
  {
    q: "Who is eligible to apply?",
    a: "Eligibility differs by degree. Bachelor's programs generally require a qualifying school-leaving credential; master's programs generally require a recognised bachelor's degree. Marks, equivalence, entrance and work-experience requirements are university- and course-specific.",
  },
  {
    q: "Can working professionals pursue this program?",
    a: "Yes. Online learning is designed to provide flexibility for working professionals, but learners should check live-class timings, examination schedules and project deadlines before enrolling.",
  },
  {
    q: "Are classes live or recorded?",
    a: "Many online programs provide a combination of live sessions, recordings, digital learning material and faculty interaction. The exact availability should be confirmed for the current intake.",
  },
  {
    q: "Are examinations conducted online?",
    a: "Online universities may use remote-proctored or other digital assessment methods. Examination rules, identity verification and attendance requirements can change by program.",
  },
  {
    q: "Are specializations available?",
    a: "Specialisation availability varies by course and intake. Check the current official prospectus for the exact choices, elective rules and any additional fees.",
  },
  {
    q: "Are scholarships available?",
    a: "Scholarships and fee concessions are not confirmed for every online course or intake. Ask the university for the current policy, eligibility, benefit amount, deadline, renewal conditions and whether the award can be combined with offers.",
  },
  {
    q: "Where can I find faculty qualifications and experience?",
    a: "Faculty assignments can change by course and term. Request the current course-specific faculty directory and confirm qualifications, teaching or industry experience, and the format for faculty interaction.",
  },
  {
    q: "Is EMI or instalment payment available?",
    a: "EMI or instalment options may be available through the university or financing partners. Confirm the total payable amount, interest, processing charges and refund terms before paying.",
  },
  {
    q: "Does the university guarantee placement?",
    a: "No online degree should be treated as a guaranteed placement. Career services may provide resume support, interview preparation, mentorship and job opportunities, while outcomes depend on the learner and market.",
  },
  {
    q: "Is the degree valid for further studies?",
    a: "Eligibility for further studies depends on the institution, regulator, program and academic session. Verify the current entitlement and admission requirements before using the degree for another qualification.",
  },
  {
    q: "How can I download the brochure?",
    a: "Use the Download Brochure button on this page. The button uses a university-specific brochure file, which can be replaced with the final brochure link later.",
  },
];

const DEFAULT_SEMESTERS = [
  {
    label: "Semester 1",
    subjects: [
      "Managerial Economics",
      "Accounting for Managers",
      "Marketing Management",
      "Professional Communication",
      "Statistics for Management",
    ],
  },
  {
    label: "Semester 2",
    subjects: [
      "Financial Management",
      "Human Resource Management",
      "Business Research Methods",
      "Legal Aspects of Business",
      "Operations Management",
    ],
  },
  {
    label: "Semester 3",
    subjects: [
      "Strategic Management",
      "Business Analytics",
      "Minor Project",
      "Professional Ethics",
      "Specialization Electives",
    ],
  },
  {
    label: "Semester 4",
    subjects: [
      "Digital Business",
      "Management in Action",
      "Major Project",
      "Entrepreneurship",
      "Specialization Electives",
    ],
  },
];

const DEFAULT_SPECIALIZATIONS = [
  "Marketing",
  "Finance",
  "Human Resource Management",
  "Business Analytics",
  "Operations",
  "Information Technology",
  "International Business",
];

const DETAIL_OVERRIDES = {
  "amity-university-online": {
    tagline:
      "A flexible online MBA and MCA learning experience for graduates and working professionals.",
    structure: "99 credits stated in the supplied brochure",
    specializationProgram: "MBA",
    curriculumProgram: "MBA",
    specializations: [
      "Business Analytics",
      "Data Science",
      "Digital Marketing Management",
      "Entrepreneurship & Leadership",
      "Finance and Accounting",
      "Human Resource Management",
      "IT Management",
      "International Business",
      "International Finance",
      "Marketing and Sales",
      "Production and Operations",
      "Healthcare Management",
    ],
    semesters: [
      {
        label: "Semester 1",
        subjects: [
          "Managerial Economics",
          "Statistics for Management",
          "Professional Communication",
          "Accounting for Managers",
          "Marketing Management",
        ],
      },
      {
        label: "Semester 2",
        subjects: [
          "Legal Aspects of Business",
          "Business Research Methods",
          "Financial Management",
          "Human Resource Management",
          "Conflict Resolution",
        ],
      },
      {
        label: "Semester 3",
        subjects: [
          "Strategic Management",
          "Professional Ethics",
          "Minor Project",
          "Specialization Electives",
        ],
      },
      {
        label: "Semester 4",
        subjects: [
          "Digital Marketing",
          "Management in Action",
          "Major Project",
          "Specialization Electives",
        ],
      },
    ],
  },
  "manipal-university-online": {
    tagline:
      "Flexible online postgraduate and undergraduate programs for distance learners.",
    specializationProgram: "MBA",
    specializations: [
      "Marketing Management",
      "Finance Management",
      "Human Resource Management",
      "Business Analytics",
      "Systems Management",
      "International Business",
    ],
  },
  "chandigarh-university-online": {
    tagline:
      "Online management and technology degrees for distance and working learners.",
    specializationProgram: "MBA",
    specializations: [
      "Marketing",
      "Finance",
      "Human Resources",
      "Operations",
      "Information Technology",
    ],
  },
  "lovely-professional-university-online": {
    tagline: "A wide catalog of online undergraduate and postgraduate degrees.",
    specializationProgram: "MBA",
    scholarshipNote:
      "The official site lists a Jai Jawan Scholarship and references 2025–26 and 2026–27 intakes; current eligibility and benefit amounts were not verified.",
    profileSources: [
      {
        label: "LPU Online Jai Jawan Scholarship",
        url: "https://www.lpuonline.com/jai-jawan-scholarship",
      },
    ],
    specializations: [
      "Marketing",
      "Finance",
      "Human Resources",
      "Business Analytics",
      "International Business",
    ],
  },
  "jain-university-online": {
    tagline:
      "Online degrees with an emphasis on business and technology tracks.",
    specializationProgram: "MBA",
    scholarshipNote:
      "JAIN Online publishes a scholarships page; the current award-wise eligibility and benefit amounts were not verified.",
    profileSources: [
      {
        label: "JAIN Online scholarships",
        url: "https://onlinejain.com/scholarships",
      },
    ],
    specializations: [
      "Marketing",
      "Finance",
      "Business Analytics",
      "Human Resources",
      "Information Technology",
    ],
  },
  "nmims-online": {
    tagline:
      "Online management programs designed for learners seeking flexible postgraduate study.",
    specializationProgram: "MBA",
    specializations: [
      "Marketing",
      "Finance",
      "Operations",
      "Human Resources",
      "Business Analytics",
    ],
  },
  "upes-online": {
    programsVerified: true,
    specializationProgram: "MBA",
    specializations: [
      "Oil and Gas",
      "Power",
      "Logistics and Supply Chain",
      "Business Analytics",
      "Digital Business",
      "Infrastructure",
      "Operations",
      "International Business",
      "Human Resource",
      "Marketing",
      "Finance",
    ],
    profileSources: [
      {
        label: "UPES Online MBA programs",
        url: "https://upesonline.ac.in/online-mba-courses",
      },
      {
        label: "UPES Online program sitemap",
        url: "https://upesonline.ac.in/sitemap.xml",
      },
    ],
  },
  "kurukshetra-university-online": {
    programsVerified: true,
    specializationProgram: "MBA",
    specializations: [
      "Business Analytics",
      "Finance",
      "Human Resource Management",
      "IT Management",
      "Marketing Management",
    ],
    profileSources: [
      {
        label: "Kurukshetra University Online MBA",
        url: "https://www.kukonline.ac.in/online-mba",
      },
      {
        label: "Kurukshetra University Online course sitemap",
        url: "https://www.kukonline.ac.in/sitemap.xml",
      },
    ],
  },
  "manav-rachna-online": {
    programsVerified: true,
    specializationProgram: "MCA",
    specializations: ["Cloud Computing and Internet of Things"],
    durationDetails: { "MA English": "2 years" },
    profileSources: [
      {
        label: "Manav Rachna Online MBA",
        url: "https://manavrachnaonline.com/online-mba/",
      },
      {
        label: "Manav Rachna Online MCA",
        url: "https://manavrachnaonline.com/online-mca/",
      },
      {
        label: "Manav Rachna Online BBA",
        url: "https://manavrachnaonline.com/online-bba/",
      },
      {
        label: "Manav Rachna Online BCA",
        url: "https://manavrachnaonline.com/online-bca/",
      },
      {
        label: "Manav Rachna Online M.Com",
        url: "https://manavrachnaonline.com/online-mcom/",
      },
      {
        label: "Manav Rachna Online MA English information",
        url: "https://manavrachnaonline.com/blogs/online-ma-english-degree-value-curriculum-and-job-opportunities/",
      },
      {
        label: "Manav Rachna Online MCA in Cloud Computing and IoT",
        url: "https://manavrachnaonline.com/online-mca/mca-in-cloud-computing-and-internet-of-things/",
      },
    ],
  },
  "parul-university-online": {
    programsVerified: true,
    profileSources: [
      {
        label: "Parul University Online program sitemap",
        url: "https://paruluniversity.online/wp-sitemap-posts-programs-1.xml",
      },
      {
        label: "Parul University Online MBA",
        url: "https://paruluniversity.online/postgraduate/online-mba-program/",
      },
      {
        label: "Parul University Online BBA",
        url: "https://paruluniversity.online/undergraduate/online-bba-program/",
      },
    ],
  },
  "mangalayatan-university-online": {
    programsVerified: true,
    specializationProgram: "MBA and MBA Plus",
    specializations: [
      "Finance",
      "Marketing",
      "Operations",
      "Human Resources",
      "Supply Chain",
      "Business Analytics",
      "Information Technology",
      "Digital Marketing",
    ],
    durationDetails: {
      BA: "3 years / 6 semesters",
      BBA: "3 years / 6 semesters",
      MBA: "2 years / 4 semesters",
      "MBA Plus": "2 years / 4 semesters",
      MCA: "2 years / 4 semesters",
      "M.Com": "2 years / 4 semesters",
    },
    feeDetails: {
      MBA: {
        tuition: "Rs. 15,000 per semester",
        examination: "Rs. 1,500 per semester",
        registration: "Rs. 1,000 one-time",
        total: "Rs. 67,000",
      },
      BBA: {
        tuition: "Rs. 9,000 per semester",
        examination: "Rs. 1,500 per semester",
        registration: "Rs. 1,000 one-time",
        total: "Rs. 64,000",
      },
      BA: {
        tuition: "Rs. 5,000 per semester",
        examination: "Rs. 1,500 per semester",
        registration: "Rs. 1,000 one-time",
        total: "Rs. 40,000",
      },
      "M.Com": {
        tuition: "Rs. 7,000 per semester",
        examination: "Rs. 1,500 per semester",
        registration: "Rs. 1,000 one-time",
        total: "Rs. 35,000",
      },
    },
    paymentOptions: "UPI, credit cards, debit cards and net banking",
    scholarshipNote:
      "The official site has a scholarship information page, but current award eligibility and benefits were not verified.",
    profileSources: [
      {
        label: "Mangalayatan University Online course list",
        url: "https://www.muonline.ac.in/course-list.php",
      },
      {
        label: "Mangalayatan University Online MBA",
        url: "https://www.muonline.ac.in/courses/mba",
      },
      {
        label: "Mangalayatan University Online BBA",
        url: "https://www.muonline.ac.in/courses/bba",
      },
      {
        label: "Mangalayatan University Online BA",
        url: "https://www.muonline.ac.in/courses/ba",
      },
      {
        label: "Mangalayatan University Online M.Com",
        url: "https://www.muonline.ac.in/courses/mcom",
      },
      {
        label: "Mangalayatan University Online payment procedure",
        url: "https://www.muonline.ac.in/payment-procedure.php",
      },
      {
        label: "Mangalayatan University Online scholarship information",
        url: "https://www.muonline.ac.in/scholarship.php",
      },
    ],
  },
  "gla-university-online": {
    programsVerified: true,
    profileSources: [
      {
        label: "GLA Online official program information",
        url: "https://glaonline.com/",
      },
    ],
  },
};

function getProgramDuration(program, university) {
  return (
    university.durationDetails?.[program] ||
    "Not verified; confirm the current programme duration"
  );
}

function getDetailData(id) {
  const base =
    UNIVERSITIES.find((university) => university.id === id) || UNIVERSITIES[0];

  const override = DETAIL_OVERRIDES[id] || {};

  return {
    ...base,
    tagline:
      override.tagline ||
      `Online ${base.programs.join(
        " and ",
      )} programs designed for graduates and working professionals.`,
    heroNote:
      "Independent program guide. Verify recognition, fees, eligibility and current admission details with the university before applying.",
    badges: [
      {
        label: "UGC-DEB",
        note: "Verify current entitlement for the program and academic session.",
      },
      {
        label: base.naac ? `NAAC ${base.naac}` : "Recognition",
        note: "Verify the current recognition status on the official university website.",
      },
    ],
    snapshot: {
      programs: `Online ${base.programs.join(", ")}`,
      fees: "Verify current intake fee",
      mode: "Online / flexible learning",
      recognition: "Verify before applying",
    },
    overview: {
      duration: "Varies by program; see verified details below or confirm with the university",
      structure:
        override.structure || "Credit-based structure as per university norms",
      eligibility:
        "Completed graduation degree from a recognised institution. Confirm marks, equivalence and other requirements with the university.",
      feeNote:
        "Confirm tuition, examination charges, scholarships, financing, EMI terms, refund policy and total payable amount before making payment.",
      body: "The program combines management and technology foundations with applied learning, specialization electives and project work. The exact curriculum and subject order may differ by university, program and academic session.",
      format:
        "Learners may receive access to live or recorded classes, digital learning material, faculty interaction, academic support and online assessments. Services can vary by cohort.",
    },
    specializations: override.specializations || DEFAULT_SPECIALIZATIONS,
    hasPublishedSpecializations: Boolean(override.specializations),
    specializationProgram: override.specializationProgram,
    durationDetails: override.durationDetails || {},
    feeDetails: override.feeDetails || {},
    paymentOptions: override.paymentOptions,
    profileSources: override.profileSources || [],
    programsVerified: Boolean(override.programsVerified),
    scholarshipNote: override.scholarshipNote,
    semesters: override.semesters || DEFAULT_SEMESTERS,
    hasPublishedCurriculum: Boolean(override.semesters),
    curriculumProgram: override.curriculumProgram,
    recognitionChecklist: [
      "Current UGC-DEB entitlement for the specific program",
      "Current specialization availability",
      "Total payable fee and refund policy",
      "Live-class schedule and recording access",
      "Examination and project requirements",
      "Career-service scope for online learners",
    ],
    steps: [
      "Confirm current recognition and entitlement for the program and academic session.",
      "Check graduation eligibility and document requirements.",
      "Compare the current fee, specialization and payment schedule.",
      "Submit the application through the official university channel.",
      "Keep the application, payment receipt and admission confirmation.",
    ],
    careerSupport: [
      "Confirm whether live classes, recordings and digital learning resources are included for the current cohort.",
      "Check faculty interaction, academic advising and project supervision arrangements.",
      "Review practical assignments, capstone or project requirements for the selected program.",
      "Ask whether online learners can access career services, resume or interview support and mentorship.",
      "Confirm career-service eligibility, duration, any additional charges and whether employer opportunities are guaranteed (they generally are not).",
    ],
    whoShouldApply: [
      "Graduates seeking a flexible postgraduate qualification",
      "Working professionals who cannot pause employment for a campus program",
      "Career switchers building foundations in management or technology",
      "Learners who can manage independent study and online assessments",
    ],
    faq: DEFAULT_FAQ,
    lastReviewed:
      "Profile framework updated; fees, awards, faculty and intake details require university confirmation",
  };
}


/* =========================================================
   ICONS
========================================================= */

function SearchIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function PinIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function ShieldIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

/* =========================================================
   SHARED COMPONENTS
========================================================= */

function CounsellingButton({
  label = "Book Free Counselling",
  className = secondaryButtonCls,
  university,
}) {
  return (
    <Link
      to={COUNSELLING_PATH}
      state={
        university
          ? { preferredUniversity: university.name }
          : undefined
      }
      className={className}
    >
      {label}
    </Link>
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
      {children}
    </span>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-6 max-w-2xl">
      {eyebrow && (
        <p className="mb-1 text-sm font-semibold text-blue-600">{eyebrow}</p>
      )}

      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>

      {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
    </div>
  );
}

function SnapshotCard({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-b border-slate-200 py-4 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 text-left text-slate-900"
      >
        <span className="font-medium">{q}</span>

        <span
          className={`flex h-7 w-7 flex-none items-center justify-center rounded-full bg-yellow-100 text-blue-700 transition-transform duration-300 ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>

      {isOpen && (
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          {a}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   CAMPUS ART
========================================================= */

const PALETTES = [
  ["#0B2A6F", "#1F4FD8", "#9DB9F8"],
  ["#12358F", "#2F63E8", "#B4CBFA"],
  ["#0A2260", "#1A44B8", "#86A6F2"],
  ["#163C9C", "#3B72F0", "#C6D8FB"],
];

function initialsOf(name) {
  return name
    .replace(/\./g, "")
    .split(/\s+/)
    .filter((word) => !["of", "and", "the"].includes(word.toLowerCase()))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function CampusArt({ index, name }) {
  const [top, bottom, tint] = PALETTES[index % PALETTES.length];

  const sunX = 55 + ((index * 47) % 210);
  const cloudX = ((sunX + 130) % 260) + 30;
  const gradientId = `sky-gradient-${index}`;

  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label={`${name} campus illustration`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>

      <rect width="320" height="200" fill={`url(#${gradientId})`} />

      <circle cx={sunX} cy="50" r="34" fill="#FFC629" opacity="0.18" />

      <circle cx={sunX} cy="50" r="20" fill="#FFC629" />

      <ellipse cx={cloudX} cy="38" rx="30" ry="8" fill="#fff" opacity="0.2" />

      <ellipse
        cx={cloudX + 22}
        cy="46"
        rx="20"
        ry="6"
        fill="#fff"
        opacity="0.14"
      />

      <rect y="160" width="320" height="40" fill="#EAF1FF" />
      <rect y="160" width="320" height="3" fill={tint} />

      <rect
        x="34"
        y="118"
        width="62"
        height="42"
        rx="2"
        fill="#fff"
        opacity="0.92"
      />

      <rect
        x="224"
        y="118"
        width="62"
        height="42"
        rx="2"
        fill="#fff"
        opacity="0.92"
      />

      {[48, 68].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="130"
            width="10"
            height="14"
            rx="1"
            fill={bottom}
            opacity="0.55"
          />

          <rect
            x={x + 190}
            y="130"
            width="10"
            height="14"
            rx="1"
            fill={bottom}
            opacity="0.55"
          />
        </g>
      ))}

      <polygon points="88,96 160,60 232,96" fill="#FFC629" />
      <rect x="88" y="94" width="144" height="5" fill="#fff" />
      <rect x="96" y="99" width="128" height="61" fill="#fff" />

      {[0, 1, 2, 3, 4].map((item) => (
        <rect
          key={item}
          x={106 + item * 22}
          y="104"
          width="9"
          height="52"
          rx="1"
          fill={bottom}
          opacity="0.3"
        />
      ))}

      <rect x="153" y="126" width="14" height="34" rx="2" fill={top} />

      <circle cx="160" cy="82" r="6" fill={top} opacity="0.85" />

      <rect x="88" y="156" width="144" height="4" fill="#D9E3F7" />

      <rect x="82" y="160" width="156" height="4" fill="#C6D3EE" />

      {[14, 306].map((x) => (
        <g key={x}>
          <rect
            x={x - 2}
            y="140"
            width="4"
            height="22"
            fill={top}
            opacity="0.7"
          />

          <circle cx={x} cy="132" r="14" fill={tint} />
          <circle cx={x} cy="132" r="14" fill={bottom} opacity="0.35" />
        </g>
      ))}

      <text
        x="16"
        y="34"
        fontSize="22"
        fontWeight="800"
        fill="#fff"
        opacity="0.28"
        fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
      >
        {initialsOf(name)}
      </text>
    </svg>
  );
}

function CampusImage({ university, index }) {
  const [failed, setFailed] = useState(false);

  if (university.image && !failed) {
    return (
      <img
        src={university.image}
        srcSet={university.imageSrcSet}
        sizes="(min-width: 1280px) 360px, (min-width: 640px) 50vw, 100vw"
        alt={university.name}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  return <CampusArt index={index} name={university.name} />;
}

function UniversityLogo({ university, className = "h-12 w-12" }) {
  const [failed, setFailed] = useState(false);

  if (!university.logo || failed) {
    return (
      <span
        className={`fu-display flex shrink-0 items-center justify-center rounded-xl border border-[#D9E3F7] bg-[#EAF1FF] font-bold text-[#1F4FD8] ${className}`}
        aria-hidden="true"
      >
        {initialsOf(university.name)}
      </span>
    );
  }

  return (
    <img
      src={university.logo}
      alt={`${university.name} logo`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-xl border border-[#D9E3F7] bg-white object-contain p-1.5 ${className}`}
    />
  );
}

/* =========================================================
   UNIVERSITY CARD
========================================================= */

function UniversityCard({ university, index, onOpen }) {
  const navigate = useNavigate();
  const emiAvailable = university.emi === "May be available";

  function openCompare(event) {
    event.stopPropagation();

    navigate("/compare", {
      state: {
        universityId: university.id,
        university,
      },
    });
  }

  return (
    <article
      onClick={() => onOpen(university.id)}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#D9E3F7] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#1F4FD8]/40 hover:shadow-[0_18px_40px_-18px_rgba(11,42,111,0.35)]"
    >
      <div className="relative aspect-16/10 w-full overflow-hidden bg-[#EAF1FF]">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <CampusImage university={university} index={index} />
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0B2A6F] shadow-sm">
          {university.type}
        </span>

        <span
          className="absolute bottom-0 left-0 right-0 h-1 bg-[#FFC629]"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3">
          <UniversityLogo university={university} />

          <span className="min-w-0">
            <span className="fu-display block text-lg font-bold leading-snug text-[#0B2A6F]">
              {university.name}
            </span>

            <span className="mt-1 flex items-center gap-1 text-sm text-[#5B6784]">
              <PinIcon className="h-3.5 w-3.5 text-[#1F4FD8]" />
              {university.city}
            </span>
          </span>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold text-[#5B6784]">
            Available programs
          </p>

          <div className="flex flex-wrap gap-2">
            {university.programs.map((program) => (
              <span
                key={program}
                className="rounded-full border border-[#D9E3F7] bg-[#EAF1FF] px-3 py-1 text-sm font-semibold text-[#1F4FD8]"
              >
                Online {program}
              </span>
            ))}
          </div>
        </div>

        <dl className="mt-4 text-sm">
          <div className="flex justify-between border-b border-[#D9E3F7] py-2">
            <dt className="font-medium text-[#5B6784]">Fee range</dt>

            <dd className="font-semibold text-[#0F1B3D]">
              Verify with counsellor
            </dd>
          </div>

          <div className="flex items-center justify-between py-2">
            <dt className="font-medium text-[#5B6784]">EMI</dt>

            <dd>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  emiAvailable
                    ? "bg-[#FFF5D1] text-[#8A6100]"
                    : "bg-[#EAF1FF] text-[#1F4FD8]"
                }`}
              >
                {university.emi}
              </span>
            </dd>
          </div>
        </dl>

        <p className="mb-5 mt-3 flex gap-2 text-xs leading-relaxed text-[#5B6784]">
          <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4FD8]" />

          <span>
            Recognition details should be verified on official university and
            UGC-DEB sources before applying.
          </span>
        </p>

        <div className="mt-auto grid grid-cols-[1.4fr_1fr] gap-2">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onOpen(university.id);
            }}
            className={primaryButtonCls}
          >
            View Profile
          </button>

          <button
            type="button"
            onClick={openCompare}
            className={compareButtonCls}
          >
            Compare
          </button>
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   DETAIL PAGE
========================================================= */

const NAV_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "programs", label: "Programs" },
  { id: "recognition", label: "Recognition" },
  { id: "fees", label: "Courses & fees" },
  { id: "scholarships", label: "Scholarships" },
  { id: "faculty", label: "Faculty" },
  { id: "admission", label: "Admission" },
  { id: "eligibility", label: "Eligibility" },
  { id: "career", label: "Learning & careers" },
  { id: "faq", label: "FAQ" },
  { id: "sources", label: "Sources" },
];

function RelatedUniversityCard({ university, onSelect }) {
  const navigate = useNavigate();

  function compareUniversity() {
    navigate("/compare", {
      state: {
        universityId: university.id,
        university,
      },
    });
  }

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_18px_40px_-18px_rgba(11,42,111,0.35)]">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <UniversityLogo university={university} className="h-12 w-12" />
          <h3 className="font-semibold text-slate-900">{university.name}</h3>
        </div>

        <p className="mt-1 text-sm text-slate-500">
          {university.city} · {university.type}
        </p>

        <p className="mt-3 text-sm text-slate-600">
          Available programs:{" "}
          <span className="font-medium text-slate-800">
            Online {university.programs.join(", ")}
          </span>
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Fee: Verify with counsellor
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSelect(university.id)}
          className={primaryButtonCls}
        >
          View Profile
        </button>

        <button
          type="button"
          onClick={compareUniversity}
          className={compareButtonCls}
        >
          Compare
        </button>
      </div>
    </div>
  );
}

function UniversityDetailPage({ activeId, onBack, onSelectUniversity }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeSemester, setActiveSemester] = useState(0);
  const [selectedBrochure, setSelectedBrochure] = useState(null);

  const university = getDetailData(activeId);
  const brochures = getUniversityBrochures(university.id);

  const relatedUniversities = UNIVERSITIES.filter(
    (item) => item.id !== activeId,
  ).slice(0, 3);

  function handleSelectUniversity(id) {
    onSelectUniversity(id);
    setOpenFaqIndex(0);
    setActiveSemester(0);

    window.scrollTo?.({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* HERO */}
      <section className="border-b border-slate-200 bg-linear-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="fu-animate-up">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  className={secondaryButtonCls}
                >
                  ← Back to directory
                </button>

                <Pill>{university.type}</Pill>
              </div>

              <div className="mt-2 flex items-center gap-3 sm:gap-4">
                <UniversityLogo
                  university={university}
                  className="h-14 w-14 sm:h-16 sm:w-16"
                />
                <h1 className="min-w-0 text-2xl font-bold leading-tight text-slate-900 sm:text-4xl">
                  {university.name}{" "}
                  <span className="text-blue-600">Online Degree Guide</span>
                </h1>
              </div>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {university.city}
              </p>

              <p className="mt-4 max-w-xl text-slate-600">
                {university.tagline}
              </p>

              <p className="mt-2 max-w-xl text-sm text-slate-500">
                {university.heroNote}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {university.badges.map((badge) => (
                  <span
                    key={badge.label}
                    title={badge.note}
                    className="rounded-full border border-yellow-300 bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-800"
                  >
                    {badge.label}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <CounsellingButton
                  label="Book Free Counselling"
                  university={university}
                />

                <a href="#programs" className={secondaryButtonCls}>
                  View Programs
                </a>

                {brochures.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedBrochure({
                        ...university,
                        brochures,
                      })
                    }
                    className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                  >
                    Download Brochure
                  </button>
                )}
              </div>
            </div>

            <div className="fu-float aspect-4/3 overflow-hidden rounded-2xl border border-slate-200 bg-blue-100 shadow-sm">
              <CampusImage
                university={university}
                index={Math.max(
                  0,
                  UNIVERSITIES.findIndex((item) => item.id === university.id),
                )}
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="fu-animate-up fu-delay-1">
              <SnapshotCard
                label="Programs available"
                value={university.snapshot.programs}
              />
            </div>

            <div className="fu-animate-up fu-delay-1">
              <SnapshotCard label="Fees" value={university.snapshot.fees} />
            </div>

            <div className="fu-animate-up fu-delay-2">
              <SnapshotCard
                label="Learning mode"
                value={university.snapshot.mode}
              />
            </div>

            <div className="fu-animate-up fu-delay-3">
              <SnapshotCard
                label="Recognition"
                value={university.snapshot.recognition}
              />
            </div>
          </div>
        </div>
        {selectedBrochure && (
          <BrochureForm
            selectedUniversity={selectedBrochure}
            universityOptions={UNIVERSITIES.slice(0, 10).map((item) => ({
              id: item.id,
              name: item.name,
              brochures: getUniversityBrochures(item.id),
            }))}
            onClose={() => setSelectedBrochure(null)}
          />
        )}
      </section>

      {/* STICKY SECTION NAVIGATION */}
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 text-sm font-semibold text-slate-500 sm:px-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="whitespace-nowrap border-b-2 border-transparent px-3 py-4 transition duration-200 hover:border-[#FFC629] hover:bg-[#FFF9E5] hover:text-[#1F4FD8]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:space-y-16 sm:px-6 sm:py-14">
        {/* OVERVIEW */}
        <section id="overview" className="scroll-mt-28">
          <SectionHeading
            eyebrow="Program guide"
            title="Overview"
            subtitle="Understand the learning format, structure and important checks before applying."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <p className="text-slate-600">{university.overview.body}</p>

              <p className="text-slate-600">{university.overview.format}</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-xs font-semibold uppercase text-blue-600">
                  Duration
                </p>

                <p className="mt-1 text-sm text-slate-700">
                  {university.overview.duration}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-xs font-semibold uppercase text-blue-600">
                  Structure
                </p>

                <p className="mt-1 text-sm text-slate-700">
                  {university.overview.structure}
                </p>
              </div>

              <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4">
                <p className="text-xs font-semibold uppercase text-yellow-700">
                  Important fee check
                </p>

                <p className="mt-1 text-sm text-slate-700">
                  {university.overview.feeNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMS */}
        <section id="programs" className="scroll-mt-28">
          <SectionHeading
            eyebrow="Programs and specializations"
            title="Programs and specializations"
            subtitle={
              university.programsVerified
                ? "These program names were listed in university online-program material checked on 18 October 2026; confirm intake availability and the exact course details before applying."
                : "Program names shown in this directory have not all been verified against a current university catalog. Confirm availability, options and syllabus with the university."
            }
          />

          <div className="flex flex-wrap gap-2">
            {university.programs.map((program) => (
              <span
                key={program}
                className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-800"
              >
                Online {program}
              </span>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">
              Specialisation options
            </h3>
            {university.hasPublishedSpecializations ? (
              <>
                <p className="mt-1 text-sm text-slate-600">
                  Options listed for Online {university.specializationProgram}
                  in available profile material; confirm they are offered for
                  your current intake.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {university.specializations.map((specialization) => (
                    <span
                      key={specialization}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700"
                    >
                      {specialization}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-2 text-sm leading-6 text-slate-600">
                A current, university-published specialisation list is not
                available in this profile yet. Request the official course
                prospectus to check options, elective rules and additional
                charges.
              </p>
            )}
          </div>

          {university.hasPublishedCurriculum ? (
            <div className="mt-10">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Online {university.curriculumProgram} curriculum outline
              </h3>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-2">
              <div
                role="tablist"
                aria-label="Semester curriculum"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {university.semesters.map((semester, index) => (
                  <button
                    key={semester.label}
                    type="button"
                    role="tab"
                    aria-selected={activeSemester === index}
                    onClick={() => setActiveSemester(index)}
                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition duration-300 ${
                      activeSemester === index
                        ? "bg-[#1F4FD8] text-white shadow-[0_10px_22px_-14px_rgba(11,42,111,0.8)]"
                        : "bg-white text-slate-600 hover:bg-[#FFF9E5] hover:text-[#0B2A6F]"
                    }`}
                  >
                    {semester.label}
                  </button>
                ))}
              </div>
            </div>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {university.semesters[activeSemester].subjects.map(
                (subject, index) => (
                  <li
                    key={subject}
                    className="fu-animate-up flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                    style={{
                      animationDelay: `${index * 70}ms`,
                    }}
                  >
                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#FFF5D1] text-xs font-bold text-[#8A6100]">
                      {index + 1}
                    </span>

                    <span>{subject}</span>
                  </li>
                ),
              )}
            </ul>
          </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm leading-6 text-slate-600">
              Detailed, university-specific syllabus and semester-wise course
              credits are not available in this profile. Ask for the current
              official syllabus; curriculum varies by degree and admission
              session.
            </div>
          )}
        </section>

        {/* RECOGNITION */}
        <section id="recognition" className="scroll-mt-28">
          <SectionHeading
            title="Recognition and verification"
            subtitle="Institution-level accreditation and approval of a specific online program are different checks. Verify the current status before enrolling."
          />

          <p className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-slate-700">
            The directory may show an institution-level NAAC grade, but this
            alone does not confirm UGC-DEB entitlement for every online
            programme. Confirm the university, exact degree and academic
            session on current official regulator and university records.
          </p>
          <div className="grid gap-6 lg:grid-cols-2">
            <ul className="space-y-3">
              {university.recognitionChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                    ✓
                  </span>

                  {item}
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="mb-4 text-sm font-semibold text-slate-900">
                Verification and admission pathway
              </h3>

              <ol className="space-y-3">
                {university.steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm text-slate-700">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-yellow-400 text-xs font-bold text-blue-950">
                      {index + 1}
                    </span>

                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* FEES */}
        <section id="fees" className="scroll-mt-28">
          <SectionHeading
            title="Courses, duration and fees"
            subtitle="The directory lists these online programs for this university. Ask for the current intake fee schedule and confirm the course is accepting applications."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-170 text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th scope="col" className="px-5 py-4">Online program</th>
                    <th scope="col" className="px-5 py-4">Typical duration*</th>
                    <th scope="col" className="px-5 py-4">Tuition and fee structure</th>
                    <th scope="col" className="px-5 py-4">Payment options</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {university.programs.map((program) => (
                    <tr key={program}>
                      <th scope="row" className="px-5 py-4 font-semibold text-slate-900">
                        Online {program}
                      </th>
                      <td className="px-5 py-4 text-slate-600">
                        {getProgramDuration(program, university)}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {university.feeDetails[program] ? (
                          <>
                            <span className="block">
                              Tuition: {university.feeDetails[program].tuition}
                            </span>
                            <span className="block">
                              Examination: {university.feeDetails[program].examination}
                            </span>
                            <span className="block">
                              Registration: {university.feeDetails[program].registration}
                            </span>
                            <strong className="mt-1 block text-slate-900">
                              Published total: {university.feeDetails[program].total}
                            </strong>
                          </>
                        ) : (
                          <>
                            Current amount and instalment schedule not verified.
                            Request the official fee breakup.
                          </>
                        )}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {university.paymentOptions ||
                          "EMI / instalments subject to university or lender terms; availability not verified."}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs leading-5 text-slate-500">
              Fee figures are shown only where an official university course
              page was accessible during the source check on 18 October 2026.
              They may change by intake; confirm exact fee components, maximum
              completion time, discounts, scholarships, EMI interest and
              refund rules before applying.
            </p>
          </div>

          <div className="mt-4 rounded-2xl border border-yellow-200 bg-yellow-50 p-5 text-sm leading-relaxed text-slate-700">
            {university.overview.feeNote}

            <p className="mt-3">
              EMI or instalment plans are not guaranteed. Ask about interest,
              processing charges, instalment dates, refund rules and the final
              total payable amount before making payment.
            </p>
          </div>
        </section>

        <section id="scholarships" className="scroll-mt-28">
          <SectionHeading
            title="Scholarships and financial support"
            subtitle="Awards and concessions are intake-specific. Confirm availability and terms with the university before relying on them."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {university.scholarshipNote && (
              <p className="border-b border-slate-100 bg-blue-50 px-5 py-4 text-sm leading-6 text-slate-700">
                {university.scholarshipNote}
              </p>
            )}
            <div className="overflow-x-auto">
              <table className="w-full min-w-150 text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th scope="col" className="px-5 py-4">What to ask about</th>
                    <th scope="col" className="px-5 py-4">Eligibility to confirm</th>
                    <th scope="col" className="px-5 py-4">Possible benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900">Merit awards</th>
                    <td className="px-5 py-4">Academic marks, entrance or other published criteria</td>
                    <td className="px-5 py-4">Fee concession only if officially offered and awarded</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900">Category or need-based support</th>
                    <td className="px-5 py-4">Applicable category, income threshold and supporting documents</td>
                    <td className="px-5 py-4">Benefit and eligible fee components as stated in the policy</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900">Early-payment / instalment offers</th>
                    <td className="px-5 py-4">Payment deadline, course and intake conditions</td>
                    <td className="px-5 py-4">Any reduction or financing terms listed in the official offer</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs leading-5 text-slate-500">
              These are categories to enquire about, not confirmed scholarships
              at {university.name}. No award amount or eligibility is
              represented as currently available. Ask for the written policy,
              application deadline, renewal rules and stacking restrictions.
            </p>
          </div>
        </section>

        <section id="faculty" className="scroll-mt-28">
          <SectionHeading
            title="Faculty and academic support"
            subtitle="Faculty assignments can differ by program, term and cohort. Request the latest official teaching-team information."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Qualifications", "Check faculty qualifications and subject-area fit for your chosen degree."],
              ["Teaching and industry experience", "Ask for current faculty profiles, relevant teaching tenure and professional experience."],
              ["Online teaching approach", "Confirm live-session access, recordings, office hours and faculty interaction."],
              ["Academic guidance", "Check who supports projects, assessments, mentoring and learner queries."],
            ].map(([title, body]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            A verified, current faculty roster with individual names,
            qualifications and experience was not included in the available
            university material; this profile does not invent faculty
            biographies. Request the current course-specific faculty directory
            from {university.name}.
          </p>
        </section>

        <section id="admission" className="scroll-mt-28">
          <SectionHeading
            title="Admission process"
            subtitle="A practical checklist for online applicants. Exact steps and deadlines vary by course and intake."
          />

          <ol className="grid gap-4 sm:grid-cols-2">
            {[
              ["Choose a program", "Check the current online course catalogue, specialisation availability and intake dates."],
              ["Check eligibility", "Verify qualification, marks, equivalence, work-experience and any entrance requirements."],
              ["Prepare documents", "Keep identity, photograph, academic records and category documents ready where applicable."],
              ["Apply and pay securely", "Use the official university application channel; review the fee schedule, refund policy and payment receipt."],
              ["Complete verification", "Respond to document checks and track the admission confirmation and student login."],
              ["Plan your study", "Review orientation, LMS access, live-class calendar, assignment rules and examination schedule."],
            ].map(([title, body], index) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">
                  {index + 1}
                </span>
                <span>
                  <strong className="text-slate-900">{title}</strong>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">{body}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* ELIGIBILITY */}
        <section id="eligibility" className="scroll-mt-28">
          <SectionHeading
            title="Eligibility"
            subtitle="Eligibility is program-specific. Confirm the current admission notice and document requirements."
          />

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 text-sm leading-relaxed text-slate-700">
            {university.programs.some((program) =>
              ["BA", "BBA", "BCA", "B.Com"].includes(program),
            )
              ? "Entry requirements differ across the undergraduate and postgraduate programs listed on this page. Confirm the required school-leaving qualification and subject/mark criteria for bachelor's programs, and a recognised bachelor's degree, minimum marks, equivalence rules and any entrance or work-experience requirements for master's programs."
              : university.overview.eligibility}
            <p className="mt-3">
              Also confirm whether final-year students can apply, accepted
              degree equivalencies, category documentation, and the rules for
              international applicants.
            </p>
          </div>
        </section>

        {/* CAREER */}
        <section id="career" className="scroll-mt-28">
          <SectionHeading
            title="Learning mode, examinations and career support"
            subtitle="Online learner services differ by course and cohort. Confirm delivery, assessment and career-service terms before applying."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-900">
                Online learning experience
              </h3>

              <ul className="space-y-3">
                {university.careerSupport.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-900">
                Who should consider it?
              </h3>

              <ul className="space-y-3">
                {university.whoShouldApply.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-yellow-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-900">
                Examinations and assessment
              </h3>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                <li>Confirm whether examinations are remote-proctored, centre-based or use a combination.</li>
                <li>Check exam calendars, attendance rules, retakes, assignment weighting and practical or project requirements.</li>
                <li>Ask what device, internet, identity-verification and technical requirements apply.</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-900">
                Placement and career assistance
              </h3>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                <li>Check whether online learners can access career services, job boards or employer events.</li>
                <li>Ask about resume reviews, interview practice, career counselling and mentorship availability.</li>
                <li>Confirm service eligibility, duration, geographic limits and additional charges.</li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                An online degree does not guarantee a promotion or placement.
                Ask for outcome definitions, cohort data and methodology before
                relying on any placement claim.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28">
          <SectionHeading
            title="Frequently asked questions"
            subtitle="Open a question to see more information."
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-6">
            {university.faq.map((item, index) => (
              <FaqItem
                key={item.q}
                q={item.q}
                a={item.a}
                isOpen={openFaqIndex === index}
                onToggle={() =>
                  setOpenFaqIndex(openFaqIndex === index ? -1 : index)
                }
              />
            ))}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Data note: {university.lastReviewed}. Recognition, fees,
            eligibility, specializations and admission details may change.
            Verify all details with the university before applying.
          </p>
        </section>

        <section id="sources" className="scroll-mt-28">
          <SectionHeading
            title="Official sources and data notes"
            subtitle="Use university and regulator sources to confirm the exact course, intake and policy before applying."
          />
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm leading-6 text-slate-700">
              Sources were checked on 18 October 2026. Where current programme
              catalogs were accessible, links are provided below. Fees,
              scholarships, faculty assignments and admission rules can change;
              details are identified as unverified where current official
              evidence was not available. A university-wide NAAC grade does
              not by itself confirm current UGC-DEB entitlement for a specific
              online degree.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              Current 2026–27 programme-level UGC-DEB entitlement was not
              verified for this profile. Check the regulator&apos;s live
              programme list and match the institution, degree and session.
            </p>
            <ul className="mt-4 grid gap-2">
              <li>
                <a
                  className="text-sm font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
                  href="https://deb.ugc.ac.in/Home/HEI_Prog_List"
                  target="_blank"
                  rel="noreferrer"
                >
                  UGC-DEB official institution and programme list
                </a>
              </li>
              {university.profileSources.map((source) => (
                <li key={source.url}>
                  <a
                    className="text-sm font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* GUIDANCE CTA */}
        <section id="apply" className="scroll-mt-28">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-blue-600 to-blue-700 text-white shadow-[0_20px_50px_-25px_rgba(11,42,111,0.7)]">
            <div className="flex flex-col gap-6 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Get free program guidance
                </h2>

                <p className="mt-3 text-sm leading-6 text-blue-100">
                  Tell us your background and we will help you shortlist
                  suitable universities based on eligibility, budget and career
                  goals.
                </p>
              </div>

              <div className="shrink-0">
                <CounsellingButton
                  label="Get My Shortlist"
                  university={university}
                  className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0B2A6F] transition duration-300 hover:-translate-y-0.5 hover:bg-[#FFF9E5] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-white/30"
                />
              </div>
            </div>
          </div>
        </section>

        {/* RELATED UNIVERSITIES */}
        <section id="related">
          <SectionHeading
            title="Related universities"
            subtitle="Explore other universities and compare their programs."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedUniversities.map((relatedUniversity) => (
              <RelatedUniversityCard
                key={relatedUniversity.id}
                university={relatedUniversity}
                onSelect={handleSelectUniversity}
              />
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-400">
            Recognition, fees, eligibility and admission details may change.
            Verify details with official university and UGC-DEB sources before
            applying.
          </p>
        </section>
      </main>
    </div>
  );
}

/* =========================================================
   MAIN UNIVERSITIES PAGE
========================================================= */

const STATES = [
  "Andhra Pradesh",
  "Chhattisgarh",
  "Delhi",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Maharashtra",
  "Mizoram",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Uttar Pradesh",
  "Uttarakhand",
];

const FEE_OPTIONS = [
  { value: "any", label: "Any fee" },
  { value: "under1", label: "Under Rs. 1 lakh" },
  { value: "1to2", label: "Rs. 1–2 lakh" },
  { value: "above2", label: "Above Rs. 2 lakh" },
];

const NAAC_OPTIONS = ["All", "A++", "A+", "A"];

export default function UniversitiesPage() {
  const location = useLocation();
  const initialUniversityId = location.state?.universityId || null;
  const [view, setView] = useState(
    initialUniversityId ? "detail" : "directory",
  );
  const [selectedId, setSelectedId] = useState(initialUniversityId);

  const [query, setQuery] = useState("");
  const [program, setProgram] = useState("All");
  const [state, setState] = useState("All");
  const [fee, setFee] = useState("any");
  const [naac, setNaac] = useState("All");
  const [emiOnly, setEmiOnly] = useState(false);

  const filteredUniversities = useMemo(() => {
    const search = query.trim().toLowerCase();

    return UNIVERSITIES.filter((university) => {
      const searchableText =
        `${university.name} ${university.city} ${university.state}`.toLowerCase();

      if (search && !searchableText.includes(search)) {
        return false;
      }

      if (program !== "All" && !university.programs.includes(program)) {
        return false;
      }

      if (state !== "All" && university.state !== state) {
        return false;
      }

      if (fee !== "any" && university.feeBand !== fee) {
        return false;
      }

      if (naac !== "All" && university.naac !== naac) {
        return false;
      }

      if (emiOnly && university.emi !== "May be available") {
        return false;
      }

      return true;
    });
  }, [query, program, state, fee, naac, emiOnly]);

  function resetFilters() {
    setQuery("");
    setProgram("All");
    setState("All");
    setFee("any");
    setNaac("All");
    setEmiOnly(false);
  }

  function openDetail(id) {
    setSelectedId(id);
    setView("detail");

    window.scrollTo?.({
      top: 0,
      behavior: "smooth",
    });
  }

  function backToDirectory() {
    setView("directory");
    setSelectedId(null);

    window.scrollTo?.({
      top: 0,
      behavior: "smooth",
    });
  }

  if (view === "detail" && selectedId) {
    return (
      <div className="fu-root min-h-screen bg-white text-[#0F1B3D]">
        <style>{STYLES}</style>

        <UniversityDetailPage
          activeId={selectedId}
          onBack={backToDirectory}
          onSelectUniversity={openDetail}
        />
      </div>
    );
  }

  return (
    <div className="fu-root min-h-screen bg-white text-[#0F1B3D]">
      <style>{STYLES}</style>

      <main>
        {/* INTRO */}
        <section className="relative overflow-hidden border-b border-[#D9E3F7] bg-[#EAF1FF]">
          <div
            className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FFC629]/40 blur-2xl"
            aria-hidden="true"
          />

          <div
            className="absolute right-40 top-20 h-40 w-40 rounded-full bg-[#1F4FD8]/15 blur-xl"
            aria-hidden="true"
          />

          <div className={`${wrapCls} relative py-14 pb-20 md:py-20 md:pb-24`}>
            <div className="fu-animate-up max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D9E3F7] bg-white px-3 py-1.5 text-sm font-semibold text-[#0B2A6F] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#FFC629]" />
                University directory
              </span>

              <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-[#0B2A6F] md:text-5xl lg:text-6xl">
                Search universities and degree programs
              </h1>

              <p className="mt-4 max-w-xl text-lg text-[#5B6784]">
                Search all available universities, then filter by MBA, MCA,
                M.Com, MA, BBA, BCA, B.Com or BA, along with location, NAAC
                grade, fees and EMI options.
              </p>
            </div>
          </div>
        </section>

        {/* FILTERS */}
        <section className={`${wrapCls} relative z-10 -mt-10`}>
          <div className="rounded-3xl border border-[#D9E3F7] bg-white p-5 shadow-[0_18px_40px_-18px_rgba(11,42,111,0.35)] md:p-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-12">
              <div className="col-span-2 lg:col-span-4">
                <label htmlFor="search" className={labelCls}>
                  Search university
                </label>

                <div className="relative">
                  <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6784]" />

                  <input
                    id="search"
                    type="search"
                    className={`${controlCls} pl-10`}
                    placeholder="Search by name or city"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </div>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="program" className={labelCls}>
                  Program
                </label>

                <select
                  id="program"
                  className={controlCls}
                  value={program}
                  onChange={(event) => setProgram(event.target.value)}
                >
                  <option value="All">All</option>
                  {PROGRAM_FILTER_OPTIONS.map((programOption) => (
                    <option key={programOption} value={programOption}>
                      {programOption}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="state" className={labelCls}>
                  Location
                </label>

                <select
                  id="state"
                  className={controlCls}
                  value={state}
                  onChange={(event) => setState(event.target.value)}
                >
                  <option value="All">All</option>

                  {STATES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="fee" className={labelCls}>
                  Fee range
                </label>

                <select
                  id="fee"
                  className={controlCls}
                  value={fee}
                  onChange={(event) => setFee(event.target.value)}
                >
                  {FEE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="naac" className={labelCls}>
                  NAAC grade
                </label>

                <select
                  id="naac"
                  className={controlCls}
                  value={naac}
                  onChange={(event) => setNaac(event.target.value)}
                >
                  {NAAC_OPTIONS.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={emiOnly}
                  onChange={(event) => setEmiOnly(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                Show universities with possible EMI
              </label>

              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-semibold text-blue-700 transition hover:text-blue-900"
              >
                Reset filters
              </button>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className={`${wrapCls} py-12`}>
          <p
            className="fu-display mb-6 text-xl font-bold text-[#0B2A6F]"
            aria-live="polite"
          >
            <span className="mr-2 inline-block rounded-lg bg-[#FFC629] px-2.5 py-0.5">
              {filteredUniversities.length}
            </span>

            {filteredUniversities.length === 1
              ? "university found"
              : "universities found"}
          </p>

          {filteredUniversities.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredUniversities.map((university, index) => (
                <div
                  key={university.id}
                  className="fu-animate-up"
                  style={{
                    animationDelay: `${index * 55}ms`,
                  }}
                >
                  <UniversityCard
                    university={university}
                    index={index}
                    onOpen={openDetail}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[#D9E3F7] bg-[#EAF1FF]/50 px-4 py-14 text-center">
              <h2 className="text-2xl font-bold text-[#0B2A6F]">
                No universities match these filters
              </h2>

              <p className="mx-auto mt-2 max-w-md text-[#5B6784]">
                Try removing a filter or ask a counsellor to shortlist options.
                Course filters reflect programs listed in the available
                university brochures; confirm the current offering with the
                university before applying.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className={primaryButtonCls}
                >
                  Clear all filters
                </button>

                <CounsellingButton label="Book Free Counselling" />
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
