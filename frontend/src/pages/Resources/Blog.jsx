import { useMemo, useState } from "react";

const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Right Online Degree Program",
    category: "Education",
    date: "September 15, 2026",
    readTime: "6 min read",
    author: "Aarti Deshmukh",
    description:
      "Learn the important factors you should consider before selecting an online degree program.",
    image: img("photo-1522202176988-66273c2fd55f"),
  },
  {
    id: 2,
    title: "Online Degree vs Regular Degree",
    category: "Career",
    date: "September 12, 2026",
    readTime: "5 min read",
    author: "Rohan Kulkarni",
    description:
      "Understand the major differences between online and regular degree programs.",
    image: img("photo-1523240795612-9a054b0db644"),
  },
  {
    id: 3,
    title: "Best Online Degree Programs for Working Professionals",
    category: "Career",
    date: "September 10, 2026",
    readTime: "7 min read",
    author: "Neha Patil",
    description:
      "Explore how working professionals can continue their education without leaving their jobs.",
    image: img("photo-1516321318423-f06f85e504b3"),
  },
  {
    id: 4,
    title: "How to Study Effectively from Home",
    category: "Study Tips",
    date: "September 6, 2026",
    readTime: "4 min read",
    author: "Aarti Deshmukh",
    description:
      "Build a daily routine, a focused workspace and habits that keep you on track in online classes.",
    image: img("photo-1434030216411-0b793f4b4173"),
  },
  {
    id: 5,
    title: "Is an Online Degree Valued by Employers?",
    category: "Career",
    date: "September 2, 2026",
    readTime: "5 min read",
    author: "Rohan Kulkarni",
    description:
      "See how recruiters view accredited online degrees and what makes a graduate stand out.",
    image: img("photo-1573497019940-1c28c88b4f3e"),
  },
  {
    id: 6,
    title: "A Simple Guide to University Admissions",
    category: "Admissions",
    date: "August 28, 2026",
    readTime: "6 min read",
    author: "Neha Patil",
    description:
      "Documents, deadlines and eligibility explained step by step so you apply with confidence.",
    image: img("photo-1503676260728-1c00da094a0b"),
  },
];

const categories = ["All", ...new Set(blogPosts.map((p) => p.category))];

/* Image with a soft gradient fallback if the link ever fails */
function PostImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-blue-600 to-blue-900 text-5xl ${className}`}
      >
        📚
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

function Avatar({ name }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
      {initials}
    </span>
  );
}

/* Full article text shown when a post is opened */
const articleContent = {
  1: [
    "Start with accreditation. A degree only helps your career if the university and the programme are recognised by the relevant authorities, so check this before anything else.",
    "Next, compare the curriculum, the faculty and how classes are delivered. Live sessions, recorded lectures and project work all suit different learners.",
    "Finally, look at the total fee, the support you get with doubts and placements, and what current students say about the experience.",
  ],
  2: [
    "A regular degree gives you a campus, fixed timings and face-to-face time with teachers. An online degree gives you flexibility to study from anywhere at your own pace.",
    "Cost is usually lower online because you save on travel and accommodation. Regular degrees can offer stronger networking through campus life.",
    "The better choice depends on your goals, your schedule and how you learn best.",
  ],
  3: [
    "Working professionals need programmes that fit around a job. Look for weekend or recorded classes, flexible exams and a clear weekly time commitment.",
    "Degrees such as BBA, MBA, BCA and MCA are popular because they build skills that can be applied at work straight away.",
    "Plan a fixed study slot each day and tell your manager early so that you have support when exams come close.",
  ],
  4: [
    "Create a dedicated study corner and keep your phone out of reach during sessions.",
    "Break each subject into small weekly goals and review them every Sunday.",
    "Join the discussion groups or live doubt sessions your university offers. Staying connected makes it much easier to stay motivated.",
  ],
  5: [
    "Many employers now accept degrees from accredited universities regardless of whether they were earned online or on campus.",
    "What sets graduates apart is practical skill: projects, internships and certifications you can show in an interview.",
    "Choose a recognised university and build a portfolio while you study.",
  ],
  6: [
    "Most admissions need your previous marksheets, an ID proof, passport-size photographs and a few other basic documents.",
    "Check the eligibility criteria and last date for each programme, then fill in the application form and pay the fee online.",
    "Keep digital copies of every document ready so you can apply quickly when seats open.",
  ],
};

function ArticleView({ post, others, onBack, onOpen, blogUrl }) {
  const paragraphs = articleContent[post.id] || [post.description];

  return (
    <div className="min-h-screen bg-white">
      <div className="relative">
        <PostImage
          src={post.image}
          alt={post.title}
          className="h-72 w-full md:h-96"
        />
        <div className="absolute inset-0 bg-linear-to-t from-blue-950/80 to-transparent" />
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 top-4 rounded-full bg-white px-5 py-2 text-sm font-semibold text-blue-900 shadow hover:bg-yellow-300 md:left-8 md:top-8"
        >
          ← Back to Blog
        </button>
      </div>

      <article className="mx-auto -mt-16 max-w-3xl px-6 pb-16">
        <div className="relative rounded-2xl bg-white p-6 shadow-xl md:p-10">
          <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-blue-950">
            {post.category}
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-gray-100 pb-6 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <Avatar name={post.author} />
              {post.author}
            </span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>

          <p className="mt-6 text-lg font-medium text-gray-700">
            {post.description}
          </p>
          {paragraphs.map((text, i) => (
            <p key={i} className="mt-5 leading-8 text-gray-700">
              {text}
            </p>
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold text-gray-900">More to read</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {others.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => onOpen(o)}
                  className="group overflow-hidden rounded-xl border border-gray-200 text-left transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <PostImage src={o.image} alt={o.title} className="h-36 w-full" />
                  <p className="p-4 font-semibold text-gray-900 group-hover:text-blue-700">
                    {o.title}
                  </p>
                </button>
              ))}
            </div>
            <div className="mt-8 text-center">
              <a
                href={blogUrl}
                className="inline-block rounded-full bg-blue-700 px-8 py-3 font-bold text-white hover:bg-blue-800"
              >
                Explore All Articles →
              </a>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

export default function Blog({ blogUrl = "/blog" }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const openPost = (post) => {
    setSelected(post);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter(
      (p) =>
        (active === "All" || p.category === active) &&
        (!q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q))
    );
  }, [active, query]);

  const [featured, ...rest] = filtered;

  if (selected) {
    const others = blogPosts.filter((p) => p.id !== selected.id).slice(0, 2);
    return (
      <ArticleView
        post={selected}
        others={others}
        blogUrl={blogUrl}
        onBack={() => setSelected(null)}
        onOpen={openPost}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-blue-700 px-6 pb-28 pt-20">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-yellow-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blue-400/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="inline-block rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-blue-950">
            Feeding Universities
          </span>

          <h1 className="mt-6 text-4xl font-bold text-white md:text-6xl">
            Our Blog
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
            Explore useful articles, career advice, university updates and
            online education guides.
          </p>

          {/* Search */}
          <div className="mx-auto mt-8 max-w-xl">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="w-full rounded-full border-0 bg-white px-6 py-4 text-gray-900 shadow-lg outline-none placeholder:text-gray-400 focus:ring-4 focus:ring-yellow-300"
            />
          </div>

          <a
            href={blogUrl}
            className="mt-6 inline-block rounded-full bg-yellow-400 px-8 py-3 font-bold text-blue-950 transition hover:bg-yellow-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-200"
          >
            Explore the Blog →
          </a>
        </div>
      </section>

      {/* Category filter */}
      <section className="relative -mt-8 px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2 rounded-2xl bg-white p-3 shadow-lg">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                active === cat
                  ? "bg-blue-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-blue-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Posts */}
      <section id="articles" className="scroll-mt-4 px-6 py-14">
        <div className="mx-auto max-w-7xl">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <p className="text-lg font-semibold text-gray-900">
                No articles found
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Try a different keyword or choose another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActive("All");
                }}
                className="mt-6 rounded-full bg-blue-700 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {/* Featured post */}
              <article className="group relative mb-10 overflow-hidden rounded-3xl bg-blue-950 shadow-xl">
                <PostImage
                  src={featured.image}
                  alt={featured.title}
                  className="h-105 w-full transition duration-700 group-hover:scale-105 md:h-120"
                />
                <div className="absolute inset-0 bg-linear-to-t from-blue-950 via-blue-950/60 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-blue-950">
                      Featured
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {featured.category}
                    </span>
                  </div>

                  <h2 className="mt-4 max-w-3xl text-2xl font-bold text-white md:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-blue-100">
                    {featured.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-blue-100">
                    <span className="flex items-center gap-2">
                      <Avatar name={featured.author} />
                      {featured.author}
                    </span>
                    <span>{featured.date}</span>
                    <span>{featured.readTime}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openPost(featured)}
                    className="mt-6 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-blue-950 transition hover:bg-yellow-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-200"
                  >
                    Read Article →
                  </button>
                </div>
              </article>

              {/* Grid */}
              {rest.length > 0 && (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post) => (
                    <article
                      key={post.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative overflow-hidden">
                        <PostImage
                          src={post.image}
                          alt={post.title}
                          className="h-56 w-full transition duration-500 group-hover:scale-110"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-blue-950 shadow">
                          {post.category}
                        </span>
                        <span className="absolute bottom-4 right-4 rounded-full bg-blue-950/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                          {post.readTime}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <h2 className="text-xl font-bold leading-snug text-gray-900 transition group-hover:text-blue-700">
                          {post.title}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-600">
                          {post.description}
                        </p>

                        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-5">
                          <div className="flex items-center gap-2">
                            <Avatar name={post.author} />
                            <div className="leading-tight">
                              <p className="text-xs font-semibold text-gray-900">
                                {post.author}
                              </p>
                              <p className="text-xs text-gray-500">
                                {post.date}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => openPost(post)}
                            className="font-semibold text-blue-700 transition hover:text-blue-900 focus:outline-none focus-visible:underline"
                          >
                            Read More →
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              <div className="mt-12 text-center">
                <a
                  href={blogUrl}
                  className="inline-block rounded-full bg-blue-700 px-8 py-3 font-bold text-white transition hover:bg-blue-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
                >
                  Explore All Articles →
                </a>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-3xl bg-blue-700 px-8 py-12 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white">
              Get new articles in your inbox
            </h3>
            <p className="mt-2 text-blue-100">
              Admission updates and career tips, once a week.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
            <input
              type="email"
              aria-label="Email address"
              placeholder="you@example.com"
              className="rounded-full border-0 px-5 py-3 text-gray-900 outline-none focus:ring-4 focus:ring-yellow-300"
            />
            <button
              type="button"
              className="rounded-full bg-yellow-400 px-6 py-3 font-bold text-blue-950 hover:bg-yellow-300"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}