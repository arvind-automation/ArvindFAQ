import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  X,
  ChevronDown,
  Moon,
  Sun,
  ArrowUp,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  Building2,
  Cpu,
  BarChart3,
  Rocket,
  Settings2,
  ClipboardList,
  Briefcase,
  MapPin,
  TrendingUp,
  Target,
  Wallet,
  Truck,
  KeyRound,
  Handshake,
  PhoneCall,
  Menu,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
} from "lucide-react";
import {
  topFAQs,
  categories,
  journeyStages,
  benefits,
  hrSpocs,
  financeSpocs,
  type FAQ,
} from "@/data/portal";
import arvindLogo from "@/assets/arvind-gcc-logo.png.asset.json";

export const Route = createFileRoute("/")({
  component: Portal,
});

const NAV = [
  { href: "#glance", label: "GCC at a Glance" },
  { href: "#faqs", label: "FAQs" },
  { href: "#journey", label: "Journey" },
  { href: "#benefits", label: "Benefits" },
  { href: "#contacts", label: "Contacts" },
];

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "understanding-gcc": Building2,
  "role-reporting": Briefcase,
  "working-model": MapPin,
  "career-growth": TrendingUp,
  "performance-kras": Target,
  "comp-benefits": Wallet,
  "relocation-support": Truck,
  "onboarding-systems": KeyRound,
  "how-we-work": Handshake,
};

function useDarkMode() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("arvind-gcc-theme") : null;
    const prefers = typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    const initial = stored ? stored === "dark" : !!prefers;
    setDark(initial);
    document.documentElement.classList.toggle("dark", initial);
  }, []);
  const toggle = () => {
    setDark((d) => {
      const n = !d;
      document.documentElement.classList.toggle("dark", n);
      try { localStorage.setItem("arvind-gcc-theme", n ? "dark" : "light"); } catch {}
      return n;
    });
  };
  return { dark, toggle };
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    observers.push(obs);
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);
  return active;
}

function Portal() {
  const { dark, toggle } = useDarkMode();
  const [query, setQuery] = useState("");
  const [openFAQs, setOpenFAQs] = useState<Record<string, boolean>>({});
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileNav, setMobileNav] = useState(false);
  const [feedback, setFeedback] = useState<null | "yes" | "no">(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyEmail = async () => {
    const email = "helpline@arvindgcc.com";
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      /* noop */
    }
  };
  const active = useActiveSection(["glance", "concerns", "faqs", "journey", "benefits", "contacts"]);
  const faqRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
      setShowTop(scrolled > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const q = query.trim().toLowerCase();
  const filteredCategories = useMemo(() => {
    if (!q) return categories;
    return categories
      .map((c) => ({
        ...c,
        faqs: c.faqs.filter(
          (f) =>
            f.q.toLowerCase().includes(q) ||
            f.a.toLowerCase().includes(q) ||
            c.title.toLowerCase().includes(q),
        ),
      }))
      .filter((c) => c.faqs.length > 0);
  }, [q]);

  const totalFAQs = categories.reduce((n, c) => n + c.faqs.length, 0);
  const visibleFAQs = filteredCategories.reduce((n, c) => n + c.faqs.length, 0);

  const filteredTopFAQs = useMemo(() => {
    if (!q) return topFAQs;
    return topFAQs.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [q]);

  // Live suggestion list — flat, cross-category, capped at 8
  const suggestions = useMemo(() => {
    if (!q) return [] as { key: string; label: string; faq: FAQ; targetId: string }[];
    const out: { key: string; label: string; faq: FAQ; targetId: string }[] = [];
    filteredTopFAQs.forEach((f, i) => {
      const key = `top-${i}`;
      out.push({ key, label: "Most Frequently Asked", faq: f, targetId: `faq-${key}` });
    });
    filteredCategories.forEach((c) => {
      c.faqs.forEach((f, i) => {
        const key = `${c.id}-${i}`;
        out.push({ key, label: c.title, faq: f, targetId: `faq-${key}` });
      });
    });
    return out.slice(0, 8);
  }, [q, filteredTopFAQs, filteredCategories]);

  const jumpToFAQ = (key: string, targetId: string) => {
    setOpenFAQs((s) => ({ ...s, [key]: true }));
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    });
  };

  const toggleFAQ = (key: string) =>
    setOpenFAQs((s) => ({ ...s, [key]: !s[key] }));

  const expandAll = () => {
    const s: Record<string, boolean> = {};
    filteredCategories.forEach((c) => c.faqs.forEach((_, i) => (s[`${c.id}-${i}`] = true)));
    filteredTopFAQs.forEach((_, i) => (s[`top-${i}`] = true));
    setOpenFAQs(s);
  };
  const collapseAll = () => setOpenFAQs({});

  // Auto-open matching FAQs so the search feels responsive
  useEffect(() => {
    if (!q) return;
    const s: Record<string, boolean> = {};
    filteredTopFAQs.forEach((_, i) => (s[`top-${i}`] = true));
    filteredCategories.forEach((c) => c.faqs.forEach((_, i) => (s[`${c.id}-${i}`] = true)));
    setOpenFAQs(s);
  }, [q, filteredTopFAQs, filteredCategories]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
    setMobileNav(false);
  };

  // Keyboard shortcut: "/" or Cmd/Ctrl+K to focus FAQ search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const isTyping =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        (target && target.isContentEditable);
      const isSlash = e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey;
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if ((isSlash && !isTyping) || isCmdK) {
        e.preventDefault();
        const input = searchRef.current;
        if (input) {
          const y = input.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
          input.focus();
          input.select();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);


  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Scroll progress bar */}
      <div className="fixed left-0 right-0 top-0 z-[60] h-1 bg-transparent">
        <div
          className="h-full bg-brand-gradient transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Watermark */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
      >
        <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-24 opacity-[0.05] dark:opacity-[0.06]">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="rotate-[-30deg] whitespace-nowrap text-[44px] font-black uppercase tracking-widest text-[color:var(--brand-ink)]"
            >
              ARVIND GCC INTERNAL
            </span>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-gradient text-primary-foreground shadow-premium">
              <span className="text-sm font-black">A</span>
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-bold tracking-tight text-[color:var(--brand-ink)] sm:text-[15px]">
                Arvind Global Capability Centre
              </span>
              <span className="truncate text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Employee Portal
              </span>
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {NAV.map((n) => {
              const id = n.href.replace("#", "");
              const isActive = active === id || (id === "faqs" && active === "concerns");
              return (
                <button
                  key={n.href}
                  onClick={() => scrollTo(id)}
                  className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n.label}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-gradient" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setMobileNav((v) => !v)}
              aria-label={mobileNav ? "Close menu" : "Open menu"}
              aria-expanded={mobileNav}
              aria-controls="mobile-nav"
              className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

          </div>
        </div>
        {mobileNav && (
          <div id="mobile-nav" className="border-t border-border bg-card lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
              {NAV.map((n) => (
                <button
                  key={n.href}
                  onClick={() => scrollTo(n.href.replace("#", ""))}
                  className="rounded-md px-3 py-2 text-left text-sm font-medium text-foreground hover:bg-secondary"
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10">
        <span id="top" aria-hidden />

        {/* Hero */}
        <section className="bg-hero-gradient perspective-scene relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 grid-futuristic opacity-70" />
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-brand-gradient opacity-30 blur-3xl animate-float-orb" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full opacity-25 blur-3xl animate-float-orb" style={{ background: "radial-gradient(circle, var(--brand-gold), transparent 70%)", animationDelay: "-4s" }} />
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
            <div className="mx-auto max-w-3xl text-center [transform-style:preserve-3d]">
              <div className="mb-8 flex justify-center [transform:translateZ(40px)]">
                <img
                  src={arvindLogo.url}
                  alt="Arvind GCC"
                  className="h-auto w-[260px] object-contain drop-shadow-[0_20px_40px_color-mix(in_oklab,var(--primary)_35%,transparent)] sm:w-[360px] lg:w-[460px]"
                  style={{ imageRendering: "auto" }}
                />
              </div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-premium backdrop-blur neon-ring animate-pulse-ring">
                <Sparkles className="h-3.5 w-3.5" />
                Internal Communication
              </div>
              <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl [transform:translateZ(20px)]">
                Welcome to <span className="text-shimmer">Arvind GCC</span>
              </h1>
              <p className="mt-5 text-lg font-semibold text-[color:var(--brand-ink)]/85 sm:text-xl">
                Built on Legacy, Designed for the Future
              </p>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                A centralized capability platform designed to strengthen HR, Finance, Procurement, and IT
                capabilities through standardization, automation, analytics, and improved operational excellence.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => scrollTo("faqs")}
                  className="group btn-3d inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Explore FAQs
                  <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </button>
                <button
                  onClick={() => scrollTo("contacts")}
                  className="btn-3d inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary"
                >
                  <PhoneCall className="h-4 w-4" />
                  View Contact SPOCs
                </button>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                {[
                  { icon: Users, label: "Employee First" },
                  { icon: ShieldCheck, label: "Transparent Transition" },
                  { icon: Rocket, label: "Future Ready" },
                ].map((b) => (
                  <span
                    key={b.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur transition-transform hover:-translate-y-0.5 hover:text-primary"
                  >
                    <b.icon className="h-3.5 w-3.5 text-primary" />
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* GCC at a Glance */}
        <Section id="glance" eyebrow="Overview" title="GCC at a Glance"
          subtitle="A concise view of what the Arvind Global Capability Centre is — and what it isn't.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Building2, title: "What is GCC", body: "The GCC is a value-led capability platform designed to strengthen select corporate and enabling activities across Arvind businesses." },
              { icon: Rocket, title: "Why GCC", body: "To improve predictability, depth, operational excellence, and allow business leaders to focus more on customers, markets, and growth." },
              { icon: Users, title: "Who is impacted", body: "Initial functions include HR, Finance, Procurement, and IT." },
              { icon: Sparkles, title: "Key Benefits", body: "Standardized processes, stronger analytics, automation, AI-enabled workflows, and cross-functional exposure." },
              { icon: ShieldCheck, title: "What remains unchanged", body: "Business ownership and decision-making continue to remain with the businesses." },
            ].map((c) => (
              <article key={c.title} className="card-premium card-premium-hover p-6">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* Concerns */}
        <Section id="concerns" eyebrow="Reassurance" title="Your Key Concerns, Answered"
          subtitle="Direct answers to the questions most on employees' minds.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "This is not a headcount reduction initiative.",
              "Your salary will not be impacted by the transition.",
              "Existing business decision-making remains unchanged.",
              "Relocation will be discussed individually where applicable.",
              "Performance assessment will remain fair and comprehensive.",
              "System access and onboarding will be communicated clearly.",
            ].map((t) => (
              <div key={t} className="card-premium flex items-start gap-3 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm font-medium leading-relaxed text-foreground">{t}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* FAQ area */}
        <section id="faqs" className="relative">
          <div ref={faqRef} className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeader eyebrow="Knowledge Base" title="Frequently Asked Questions"
              subtitle="Search across every category, or jump directly to a topic." />

            {/* Search */}
            <div className="mx-auto mt-8 max-w-3xl">
              <div className="glass-card neon-ring flex items-center gap-3 p-2 pl-4 transition-shadow focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_22%,transparent)]">
                <Search className="h-5 w-5 text-primary" />
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions, answers, or categories…"
                  aria-label="Search FAQs. Press slash or Control K to focus."
                  aria-keyshortcuts="/ Control+K"
                  className="flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <kbd
                  aria-hidden
                  className="hidden shrink-0 items-center gap-1 rounded-md border border-border bg-secondary px-2 py-1 font-mono text-[11px] font-semibold text-muted-foreground sm:inline-flex"
                >
                  /
                </kbd>
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}

              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>
                  Showing <span className="font-semibold text-foreground">{visibleFAQs}</span> of{" "}
                  <span className="font-semibold text-foreground">{totalFAQs}</span> FAQs
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={expandAll}
                    className="rounded-md border border-border bg-card px-3 py-1.5 font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    Expand all
                  </button>
                  <button
                    onClick={collapseAll}
                    className="rounded-md border border-border bg-card px-3 py-1.5 font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    Collapse all
                  </button>
                </div>
              </div>

              {/* Live suggestions */}
              {q && (
                <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card shadow-premium">
                  <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    <span>
                      {suggestions.length > 0
                        ? `Top ${suggestions.length} match${suggestions.length === 1 ? "" : "es"} for “${query}”`
                        : `No matches for “${query}”`}
                    </span>
                    {suggestions.length > 0 && (
                      <span className="text-primary">Click to jump</span>
                    )}
                  </div>
                  {suggestions.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-muted-foreground">
                      Try a different keyword, or{" "}
                      <button
                        onClick={() => setQuery("")}
                        className="font-semibold text-primary hover:underline"
                      >
                        clear the search
                      </button>
                      .
                    </div>
                  ) : (
                    <ul className="max-h-[360px] divide-y divide-border overflow-y-auto">
                      {suggestions.map((s) => (
                        <li key={s.key}>
                          <button
                            onClick={() => jumpToFAQ(s.key, s.targetId)}
                            className="group flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-secondary/60 focus-visible:bg-secondary/60 focus-visible:outline-none"
                          >
                            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-accent text-[11px] font-bold text-primary">
                              Q
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                                {s.label}
                              </span>
                              <span className="mt-0.5 block text-sm font-semibold leading-snug text-foreground">
                                <Highlight text={s.faq.q} q={q} />
                              </span>
                              <span className="mt-1 line-clamp-2 block text-xs text-muted-foreground">
                                <Highlight text={s.faq.a} q={q} />
                              </span>
                            </span>
                            <ChevronDown className="mt-1 h-4 w-4 shrink-0 -rotate-90 text-muted-foreground transition-transform group-hover:text-primary" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>


            {/* Quick Navigation */}
            <div className="mt-10">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Quick Navigation
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {categories.map((c) => {
                  const Icon = CATEGORY_ICONS[c.id] ?? Layers;
                  return (
                    <button
                      key={c.id}
                      onClick={() => scrollTo(`cat-${c.id}`)}
                      className="card-premium card-premium-hover group flex items-center gap-3 p-4 text-left"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-brand-gradient group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-foreground">{c.title}</span>
                        <span className="block text-xs text-muted-foreground">{c.faqs.length} question{c.faqs.length === 1 ? "" : "s"}</span>
                      </span>
                    </button>
                  );
                })}
                <button
                  onClick={() => scrollTo("contacts")}
                  className="card-premium card-premium-hover group flex items-center gap-3 p-4 text-left"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-brand-gradient group-hover:text-primary-foreground">
                    <PhoneCall className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-foreground">Contact SPOCs</span>
                    <span className="block text-xs text-muted-foreground">Reach the right person</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Most FAQ */}
            <div className="mt-14">
              <h3 className="text-2xl font-black tracking-tight sm:text-3xl">Most Frequently Asked</h3>
              <p className="mt-1 text-sm text-muted-foreground">The critical questions, answered first.</p>
              <div className="mt-6 space-y-3">
                {filteredTopFAQs.length === 0 ? (
                  <EmptyResults onClear={() => setQuery("")} />
                ) : (
                  filteredTopFAQs.map((f, i) => (
                    <AccordionItem
                      key={`top-${i}`}
                      id={`faq-top-${i}`}
                      faq={f}
                      open={!!openFAQs[`top-${i}`]}
                      onToggle={() => toggleFAQ(`top-${i}`)}
                      highlight={q}
                      accent
                    />
                  ))
                )}
              </div>
            </div>

            {/* Categories */}
            <div className="mt-16 space-y-10">
              {filteredCategories.length === 0 && !!q && (
                <EmptyResults onClear={() => setQuery("")} />
              )}
              {filteredCategories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id] ?? Layers;
                return (
                  <div key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-24">
                    <div className="mb-4 flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-premium">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-xl font-bold">{cat.title}</h4>
                          <span className="rounded-full border border-border bg-secondary px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                            {cat.faqs.length} FAQ{cat.faqs.length === 1 ? "" : "s"}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{cat.description}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {cat.faqs.map((f, i) => (
                        <AccordionItem
                          key={`${cat.id}-${i}`}
                          id={`faq-${cat.id}-${i}`}
                          faq={f}
                          open={!!openFAQs[`${cat.id}-${i}`]}
                          onToggle={() => toggleFAQ(`${cat.id}-${i}`)}
                          highlight={q}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Journey */}
        <Section id="journey" eyebrow="Roadmap" title="GCC Transformation Journey"
          subtitle="From continuity today to future-ready capabilities tomorrow.">
          {/* Desktop horizontal */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute left-6 right-6 top-[38px] h-0.5 bg-border" />
              <div className="absolute left-6 top-[38px] h-0.5 bg-brand-gradient" style={{ width: "calc((100% - 3rem) * 0.15)" }} />
              <div className="relative grid grid-cols-6 gap-4">
                {journeyStages.map((s, i) => {
                  const icons = [ClipboardList, ShieldCheck, Settings2, Cpu, BarChart3, Rocket];
                  const Icon = icons[i];
                  return (
                    <div key={s.title} className="flex flex-col items-center text-center">
                      <div className="relative z-10 grid h-[76px] w-[76px] place-items-center rounded-2xl border border-border bg-card shadow-premium">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-primary-foreground">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                      <div className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                        Stage {i + 1}
                      </div>
                      <h4 className="mt-1 text-sm font-bold">{s.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {/* Mobile vertical */}
          <div className="lg:hidden">
            <ol className="relative space-y-6 border-l border-border pl-6">
              {journeyStages.map((s, i) => {
                const icons = [ClipboardList, ShieldCheck, Settings2, Cpu, BarChart3, Rocket];
                const Icon = icons[i];
                return (
                  <li key={s.title} className="relative">
                    <span className="absolute -left-[34px] top-0 grid h-8 w-8 place-items-center rounded-lg bg-brand-gradient text-primary-foreground shadow-premium">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="card-premium p-4">
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        Stage {i + 1}
                      </div>
                      <h4 className="mt-1 text-sm font-bold">{s.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Section>

        {/* Benefits */}
        <Section id="benefits" eyebrow="Employee Value" title="Employee Benefits"
          subtitle="What the GCC experience brings to you.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => {
              const icons = [Clock, Sparkles, ShieldCheck, Layers, Cpu, GraduationCap];
              const Icon = icons[i] ?? Sparkles;
              return (
                <article key={b.title} className="card-premium card-premium-hover group overflow-hidden p-6">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-premium transition-transform group-hover:scale-[1.04]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                </article>
              );
            })}
          </div>
        </Section>

        {/* Contacts */}
        <Section id="contacts" eyebrow="Directory" title="Contact SPOCs"
          subtitle="Reach the right point of contact for personalized clarification.">
          <div className="space-y-10">
            <ContactGroup label="HR SPOCs" items={hrSpocs} />
            <ContactGroup label="Finance SPOCs" items={financeSpocs} />
          </div>
        </Section>

        {/* Feedback */}
        <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="card-premium relative overflow-hidden p-8 text-center">
            <div className="pointer-events-none absolute inset-0 bg-brand-gradient opacity-[0.06]" />
            <h3 className="relative text-2xl font-black tracking-tight">Was this helpful?</h3>
            <p className="relative mt-2 text-sm text-muted-foreground">
              Your feedback helps us make this portal clearer for everyone.
            </p>
            {feedback === null ? (
              <div className="relative mt-6 flex items-center justify-center gap-3">
                <button
                  onClick={() => setFeedback("yes")}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-premium transition-transform hover:-translate-y-0.5"
                >
                  <ThumbsUp className="h-4 w-4" /> Yes
                </button>
                <button
                  onClick={() => setFeedback("no")}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <ThumbsDown className="h-4 w-4" /> No
                </button>
              </div>
            ) : (
              <div className="relative mt-6 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {feedback === "yes"
                  ? "Thank you for your feedback. We're glad this was helpful."
                  : "Thank you for your feedback. Please connect with the relevant SPOC for additional clarification."}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div
            className="mb-8 flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
            aria-labelledby="helpline-heading"
          >
            <div className="flex min-w-0 items-start gap-3">
              <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0 text-sm">
                <div id="helpline-heading" className="font-semibold text-foreground">
                  For any queries, please reach out to us at:
                </div>
                <a
                  href="mailto:helpline@arvindgcc.com"
                  className="mt-0.5 inline-block break-all text-[15px] font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                >
                  helpline@arvindgcc.com
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={emailCopied ? "Email address copied" : "Copy helpline email address"}
              aria-live="polite"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-card px-3 py-2 text-xs font-semibold text-primary shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden /> Copy email
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient text-primary-foreground shadow-premium">
                <span className="text-sm font-black">A</span>
              </span>
              <div className="text-sm">
                <div className="font-bold text-[color:var(--brand-ink)]">Arvind Global Capability Centre</div>
                <div className="text-xs text-muted-foreground">Employee FAQ Portal · Internal Use Only</div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Arvind Group. All rights reserved.
            </div>
          </div>
          <div className="mt-6 rounded-xl border border-primary/20 bg-accent/50 p-4 text-xs leading-relaxed text-accent-foreground">
            <strong className="mr-1 text-primary">Internal Use Disclaimer:</strong>
            This information is intended solely for employees of Arvind Group. Unauthorized reproduction,
            forwarding, distribution, screenshots or sharing outside the organization is prohibited.
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <button
        onClick={() =>
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
        }
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 grid h-11 w-11 place-items-center rounded-full bg-brand-gradient text-primary-foreground shadow-premium-lg transition-all ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <div className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function AccordionItem({
  faq,
  open,
  onToggle,
  highlight,
  accent,
  id,
}: {
  faq: FAQ;
  open: boolean;
  onToggle: () => void;
  highlight?: string;
  accent?: boolean;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`card-premium overflow-hidden scroll-mt-24 ${
        accent ? "border-l-4 border-l-primary" : ""
      } ${open ? "shadow-premium-lg ring-1 ring-primary/30" : ""}`}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start gap-4 p-5 text-left transition-colors hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
          <span className="text-[13px] font-bold">Q</span>
        </span>
        <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug text-foreground">
          <Highlight text={faq.q} q={highlight} />
        </span>
        <ChevronDown
          className={`mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
            open ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border bg-surface/60 px-5 py-4 pl-[68px] text-sm leading-relaxed text-muted-foreground">
            <Highlight text={faq.a} q={highlight} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Highlight({ text, q }: { text: string; q?: string }) {
  if (!q) return <>{text}</>;
  const needle = q.trim();
  if (!needle) return <>{text}</>;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(re);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="rounded bg-primary/20 px-0.5 font-semibold text-primary dark:bg-primary/30"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}


function EmptyResults({ onClear }: { onClear: () => void }) {
  return (
    <div className="card-premium flex flex-col items-center gap-3 p-10 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-primary">
        <Search className="h-5 w-5" />
      </div>
      <h4 className="text-lg font-bold">No results found</h4>
      <p className="max-w-sm text-sm text-muted-foreground">
        We couldn't find any FAQs matching your search. Try different keywords or clear the search.
      </p>
      <button
        onClick={onClear}
        className="mt-2 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary"
      >
        <X className="h-4 w-4" /> Clear search
      </button>
    </div>
  );
}

function ContactGroup({
  label,
  items,
}: {
  label: string;
  items: { name: string; fn: string; email: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
        <span className="h-px flex-1 max-w-8 bg-border" />
        {label}
        <span className="h-px flex-1 bg-border" />
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => {
          const emails = p.email.split(",").map((e) => e.trim());
          const initials = p.name
            .replace(/\s*\/.*$/, "")
            .split(" ")
            .map((s) => s[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
          return (
            <article key={p.name + p.fn} className="card-premium card-premium-hover p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-sm font-bold text-primary-foreground shadow-premium">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h4 className="truncate text-[15px] font-bold text-foreground">{p.name}</h4>
                  <p className="mt-0.5 text-xs font-medium text-primary">{p.fn}</p>
                </div>
              </div>
              <div className="mt-4 space-y-1.5 border-t border-border pt-4">
                {emails.map((em) => (
                  <a
                    key={em}
                    href={`mailto:${em}`}
                    className="group flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{em}</span>
                  </a>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
