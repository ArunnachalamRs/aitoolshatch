
"use client";

import { useEffect, useMemo, useState, type FormEvent, type ElementType } from "react";
import {
  Search, Sparkles, LayoutGrid, Video, Image as ImageIcon,
  Pencil, Layers, AudioLines, Code2, Megaphone, GraduationCap,
  BriefcaseBusiness, MoreHorizontal, ExternalLink, ChevronDown,
  Mail, User, MessageSquare, Send,
  ArrowRight,
} from "lucide-react";
import {
  FaYoutube,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { tools } from "../data/tools";
import AdsterraBanner from "./AdsterraBanner";

const categoryIcons: Record<string, ElementType> = {
  "AI Chatbots": Sparkles,
  "AI Research": Search,
  "AI Image": ImageIcon,
  "AI Design": Layers,
  "AI Video": Video,
  "AI Writing": Pencil,
  "AI Audio": AudioLines,
  "AI Music": AudioLines,
  "AI Coding": Code2,
  "AI Productivity": BriefcaseBusiness,
  "AI Marketing": Megaphone,
  "AI Automation": Layers,
  "AI Education": GraduationCap,
  "AI Presentations": LayoutGrid,
};

const categoryNames: Record<string, string> = {
  "AI Chatbots": "Chatbots",
  "AI Research": "Research",
  "AI Image": "Image",
  "AI Design": "Design",
  "AI Video": "Video",
  "AI Writing": "Writing",
  "AI Audio": "Audio",
  "AI Music": "Music",
  "AI Coding": "Coding",
  "AI Productivity": "Productivity",
  "AI Marketing": "Marketing",
  "AI Automation": "Automation",
  "AI Education": "Education",
  "AI Presentations": "Presentations",
};

const categoryColor: Record<string, string> = {
  "AI Chatbots": "bg-emerald-50 text-emerald-700",
  "AI Research": "bg-blue-50 text-blue-700",
  "AI Image": "bg-purple-50 text-purple-700",
  "AI Design": "bg-pink-50 text-pink-700",
  "AI Video": "bg-indigo-50 text-indigo-700",
  "AI Writing": "bg-orange-50 text-orange-700",
  "AI Audio": "bg-cyan-50 text-cyan-700",
  "AI Music": "bg-fuchsia-50 text-fuchsia-700",
  "AI Coding": "bg-sky-50 text-sky-700",
  "AI Productivity": "bg-violet-50 text-violet-700",
  "AI Marketing": "bg-amber-50 text-amber-700",
  "AI Automation": "bg-teal-50 text-teal-700",
  "AI Education": "bg-rose-50 text-rose-700",
  "AI Presentations": "bg-blue-50 text-blue-700",
};

const brandColor: Record<string, string> = {
  chatgpt: "bg-emerald-700",
  claude: "bg-orange-100 text-orange-700",
  "google-gemini": "bg-blue-100 text-blue-700",
  perplexity: "bg-teal-700",
  midjourney: "bg-slate-950",
  runway: "bg-slate-950 text-emerald-400",
  canva: "bg-gradient-to-br from-cyan-500 to-purple-600",
  grammarly: "bg-emerald-600",
  "notion-ai": "bg-white text-black border",
  elevenlabs: "bg-white text-gray-900 border",
};

function ToolLogo({
  id, name, logo,
}: {
  id: string;
  name: string;
  logo?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt={`${name} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-[58px] w-[58px] shrink-0 rounded-2xl border border-gray-100 bg-white object-contain p-1.5"
      />
    );
  }

  return (
    <div className={`flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-2xl text-2xl font-bold text-white ${brandColor[id] || "bg-gradient-to-br from-violet-600 to-purple-800"}`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

export default function HomePageClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [pricing, setPricing] = useState("all");
  const [sort, setSort] = useState("popular");
  const [showMore, setShowMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const toolsPerPage = 7;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const categories = useMemo(
    () => [...new Set(tools.map((tool) => tool.category))].sort(),
    []
  );

  const filteredTools = useMemo(() => {
    let result = [...tools];

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter((tool) =>
        `${tool.name} ${tool.description} ${tool.category}`
          .toLowerCase()
          .includes(q)
      );
    }

    if (category !== "all") {
      result = result.filter((tool) => tool.category === category);
    }

    if (pricing !== "all") {
      result = result.filter((tool) => tool.pricing === pricing);
    }

    if (sort === "popular") {
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
    } else if (sort === "az") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [search, category, pricing, sort]);

  const hasFilters =
    search.trim() !== "" || category !== "all" || pricing !== "all";

  // Reset to the first page whenever the visible result set or its order changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, pricing, sort]);

  const totalPages = Math.ceil(filteredTools.length / toolsPerPage);
  const startIndex = (currentPage - 1) * toolsPerPage;
  const paginatedTools = filteredTools.slice(startIndex, startIndex + toolsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  function goToPage(page: number) {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
    document.getElementById("tools-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setPricing("all");
    setSort("popular");
  }

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`AIToolsHatch enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:contact@aitoolshatch.online?subject=${subject}&body=${body}`;
  }

  const quickCategories = categories.slice(0, showMore ? categories.length : 9);

  return (
    <>
      {/* HERO */}
      <section
        id="dashboard"
        className="relative overflow-hidden bg-gradient-to-br from-[#f5efff] via-[#fbfaff] to-[#edf5ff]"
      >
        <div className="pointer-events-none absolute -left-44 -top-28 h-[420px] w-[420px] rounded-full border-[42px] border-purple-200/40" />
        <div className="pointer-events-none absolute -right-44 top-12 h-[430px] w-[430px] rounded-full border-[42px] border-blue-200/40" />

        <div className="relative mx-auto max-w-7xl px-4 pb-9 pt-12 text-center sm:px-6 sm:pb-12 sm:pt-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-violet-100/80 px-4 py-2 text-xs font-bold text-violet-900 sm:text-sm">
            <Sparkles size={16} />
            The Ultimate AI Tools Directory
          </div>

          <h1 className="mx-auto max-w-5xl text-3xl font-extrabold leading-tight tracking-tight text-[#171329] sm:text-4xl lg:text-[46px]">
            Discover the 500+ Best{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              AI Tools
            </span>{" "}
            in One Place
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
            Explore, search, and compare AI tools for video, image,
            writing, productivity and more.
            <br className="hidden sm:block" />
            Find free and paid AI tools, all in one hub.
          </p>

          {/* SEARCH AND FILTERS */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              document.getElementById("tools-list")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-2.5 rounded-2xl border border-white bg-white p-3 shadow-[0_12px_35px_rgba(91,45,160,0.10)] md:grid-cols-[minmax(0,1fr)_185px_165px_115px]"
          >
            <label className="relative block">
              <span className="sr-only">Search AI tools</span>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search AI tools (e.g. ChatGPT, Runway, Midjourney...)"
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
            </label>

            <label className="relative">
              <span className="sr-only">Choose category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-9 text-sm text-gray-800 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              >
                <option value="all">All Categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            </label>

            <label className="relative">
              <span className="sr-only">Choose pricing</span>
              <select
                value={pricing}
                onChange={(e) => setPricing(e.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-9 text-sm text-gray-800 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              >
                <option value="all">Free or Paid</option>
                <option value="free">Free</option>
                <option value="paid">Paid</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            </label>

            <button
              type="submit"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Search size={17} />
              Search
            </button>
          </form>
        </div>
      </section>

      {/* CATEGORIES */}
      <section
        aria-label="AI tool categories"
        className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8"
      >
        <div className="flex gap-2.5 overflow-x-auto pb-3 [scrollbar-width:thin]">
          <button
            onClick={() => setCategory("all")}
            className={`flex min-w-[105px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border px-4 py-3.5 transition ${
              category === "all"
                ? "border-violet-100 bg-[#f0e8ff] text-violet-900"
                : "border-gray-100 bg-white text-gray-800 hover:border-violet-200 hover:bg-violet-50"
            }`}
          >
            <LayoutGrid size={25} className="text-violet-600" />
            <span className="text-xs font-bold">All Tools</span>
          </button>

          {quickCategories.map((item) => {
            const Icon = categoryIcons[item] || Sparkles;
            return (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`flex min-w-[105px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border px-4 py-3.5 transition ${
                  category === item
                    ? "border-violet-100 bg-[#f0e8ff] text-violet-900"
                    : "border-gray-100 bg-white text-gray-800 hover:border-violet-200 hover:bg-violet-50"
                }`}
              >
                <Icon size={25} className="text-violet-600" />
                <span className="whitespace-nowrap text-xs font-bold">
                  {categoryNames[item] || item}
                </span>
              </button>
            );
          })}

          {categories.length > 9 && (
            <button
              onClick={() => setShowMore(!showMore)}
              className="flex min-w-[105px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-white px-4 py-3.5 text-gray-800 hover:border-violet-200 hover:bg-violet-50"
            >
              <MoreHorizontal size={25} className="text-violet-600" />
              <span className="text-xs font-bold">
                {showMore ? "Less" : "More"}
              </span>
            </button>
          )}
        </div>
      </section>

      {/* TOOLS */}
      <section
        id="tools-list"
        aria-labelledby="tools-heading"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 pt-7 sm:px-6 lg:px-8"
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="tools-heading" className="text-2xl font-extrabold tracking-tight text-[#171329] sm:text-[27px]">
              {hasFilters ? "AI Tools Results" : "AI Tools"}
              <span className="ml-2 text-violet-700">({filteredTools.length})</span>
            </h2>
            <p className="mt-1.5 text-sm text-gray-500">
              A curated collection of AI tools. Use search and filters to find the right tool for you.
            </p>
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            Sort by:
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-violet-500"
            >
              <option value="popular">Popular</option>
              <option value="az">Name A–Z</option>
              <option value="za">Name Z–A</option>
            </select>
          </label>
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 py-16 text-center">
            <Search size={34} className="mx-auto text-gray-400" />
            <h3 className="mt-4 text-lg font-bold text-gray-900">No AI tools found</h3>
            <p className="mt-2 text-sm text-gray-500">Try another search or change your filters.</p>
            <button onClick={clearFilters} className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedTools.map((tool) => (
              <article
                key={tool.id}
                className="flex min-h-[178px] min-w-0 flex-col justify-between rounded-2xl border border-[#e9e6ef] bg-white p-4 shadow-[0_2px_8px_rgba(35,20,65,0.035)] transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_10px_25px_rgba(91,45,160,0.09)]"
              >
                <div className="flex items-start gap-3">
                  <ToolLogo id={tool.id} name={tool.name} logo={tool.logo} />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-bold text-gray-950">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 min-h-[40px] text-xs leading-5 text-gray-600">
                      {tool.description}
                    </p>
                  </div>

                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    tool.pricing === "free"
                      ? "bg-green-100 text-green-800"
                      : "bg-purple-100 text-purple-800"
                  }`}>
                    {tool.pricing === "free" ? "Free" : "Paid"}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className={`max-w-[55%] truncate rounded-full px-3 py-1.5 text-[11px] font-medium ${
                    categoryColor[tool.category] || "bg-indigo-50 text-indigo-800"
                  }`}>
                    {categoryNames[tool.category] || tool.category}
                  </span>

                  <a
                    href={tool.affiliateApproved && tool.affiliateUrl ? tool.affiliateUrl : tool.websiteUrl}
                    target="_blank"
                    rel={tool.affiliateApproved && tool.affiliateUrl ? "sponsored noopener noreferrer" : "noopener noreferrer"}
                    aria-label={`Visit ${tool.name} website`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-2.5 text-xs font-bold !text-white shadow-sm transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700"
                  >
                    Visit Tool
                    <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <nav
            aria-label="AI tools pagination"
            className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row"
          >
            <p className="text-sm text-gray-500" aria-live="polite">
              Showing {startIndex + 1}–{Math.min(startIndex + toolsPerPage, filteredTools.length)} of {filteredTools.length} AI tools
            </p>

            <div className="flex max-w-full items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Go to previous page"
                className="shrink-0 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-violet-300 hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {pageNumbers.map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => goToPage(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`h-9 min-w-9 shrink-0 rounded-lg px-3 text-sm font-semibold transition ${
                    currentPage === page
                      ? "bg-violet-600 text-white shadow-sm"
                      : "border border-gray-200 bg-white text-gray-700 hover:border-violet-300 hover:bg-violet-50"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Go to next page"
                className="shrink-0 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-violet-300 hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </nav>
        )}
      </section>

      {/* SEO CONTENT */}
      <section className="border-t border-gray-100 bg-[#faf9fc]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <h2 className="text-2xl font-extrabold text-[#171329]">
            Discover the Best AI Tools and Websites
          </h2>
          <p className="mt-4 max-w-5xl text-sm leading-7 text-gray-600">
            AIToolsHatch is an AI tools directory that helps you discover
            artificial intelligence websites and software in one place.
            Explore AI chatbots, AI video generators, AI image generators,
            writing assistants, coding tools, productivity software and more.
            Browse free and paid AI tools to find solutions for learning,
            creativity, work and business.
          </p>
          <p className="mt-3 max-w-5xl text-sm leading-7 text-gray-600">
            Whether you are a student, developer, designer, content creator
            or business owner, AIToolsHatch makes it easier to explore AI
            websites, compare available tools and visit their official websites.
          </p>
        </div>
      </section>
<AdsterraBanner />
      {/* FOOTER */}
      <footer id="contact" className="scroll-mt-20 bg-[#f5f1ff]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-9 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.75fr_0.95fr_1.15fr] lg:gap-10 lg:px-8">

          {/* BRAND */}
          <div>
            <a href="#dashboard" className="inline-flex items-center gap-2.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-md shadow-violet-200">
                <Sparkles size={25} />
              </span>
              <span className="text-[25px] font-extrabold tracking-tight text-[#171329]">
                AI<span className="text-violet-700">Tools</span>Hatch
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-700">
              Your one-stop directory to discover, compare and explore the
              best AI tools — free and paid, across all categories.
            </p>

            <div className="mt-5 flex gap-2.5">
  {[
    { Icon: FaYoutube, label: "YouTube" },
    { Icon: FaLinkedin, label: "LinkedIn" },
    { Icon: FaInstagram, label: "Instagram" },
  ].map(({ Icon, label }) => (
    <a
      key={label}
      href="#contact"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-100 bg-white text-violet-700 transition hover:-translate-y-1 hover:bg-violet-100"
    >
      <Icon size={18} />
    </a>
  ))}
</div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h2 className="text-base font-extrabold text-[#171329]">Quick Links</h2>
            <nav aria-label="Footer navigation" className="mt-5 flex flex-col gap-3.5 text-sm text-gray-700">
              {[
                ["Dashboard", "#dashboard"],
                ["All AI Tools", "#tools-list"],
                ["AI Categories", "#tools-list"],
                ["Free AI Tools", "#tools-list"],
                ["Paid AI Tools", "#tools-list"],
              ].map(([label, href]) => (
                <a key={label} href={href} className="flex items-center justify-between gap-3 transition hover:text-violet-700">
                  {label}<ArrowRight size={14} />
                </a>
              ))}
            </nav>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h2 className="text-base font-extrabold text-[#171329]">Contact Us</h2>
            <p className="mt-5 text-sm leading-7 text-gray-700">
              Have a question, suggestion or business inquiry? Send us a
              message and we'll get back to you soon.
            </p>
<a
  href="mailto:kgfarun2002@gmail.com"
  suppressHydrationWarning
  className="mt-5 inline-flex items-center gap-2.5 text-sm font-bold text-violet-700 hover:text-violet-900"
>
  <Mail size={19} aria-hidden="true" />
  Email Us
</a>
          </div>

   
        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-[#e4dcef]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-center text-xs text-gray-600 sm:flex-row lg:px-8">
            <p>AIToolsHatch. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/privacy-policy" className="hover:text-violet-700">Privacy Policy</a>
              <span>|</span>
              <a href="/terms" className="hover:text-violet-700">Terms of Use</a>
              <span>|</span>
              <a href="/affiliate-disclosure" className="hover:text-violet-700">Affiliate Disclosure</a>
              
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
