"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CircleHelp,
  Search,
  ShieldCheck,
  Smartphone,
  Cloud,
  LayoutDashboard,
  Wallet,
  FileText,
  UserRound,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const faqCategories = [
  "All questions",
  "Getting started",
  "Features",
  "Account & data",
];

const faqs = [
  {
    category: "Getting started",
    question: "What is MyLife?",
    answer:
      "MyLife is an all-in-one personal assistant application designed to bring everyday personal organization into one place. It combines tasks, reminders, calendar events, finances, goals, habits, notes, journal entries, documents and a personal dashboard.",
  },
  {
    category: "Getting started",
    question: "Which platform is MyLife available on?",
    answer:
      "MyLife is being developed primarily as an Android application using Kotlin and Jetpack Compose. The MyLife website provides product information, feature details and project updates. Check the Download page for the latest availability information.",
  },
  {
    category: "Getting started",
    question: "How do I get started with MyLife?",
    answer:
      "The intended starting point is to create an account using your email address and password, verify your email, and then begin organizing your personal information through the available modules.",
  },
  {
    category: "Getting started",
    question: "Do I need an account to use MyLife?",
    answer:
      "MyLife is designed around individual user accounts. Account registration and email verification are part of its authentication flow. Check the app for the features available before and after signing in.",
  },

  {
    category: "Features",
    question: "What can I manage with MyLife?",
    answer:
      "MyLife includes ten main areas: Dashboard, Tasks, Reminders, Calendar, Finance, Goals, Habits, Notes, Journal and Documents. Each module is designed to help you manage a different part of everyday life.",
  },
  {
    category: "Features",
    question: "Can I organize my daily tasks?",
    answer:
      "Yes. The Tasks module is designed to help you create, organize and manage everyday responsibilities so you can keep track of the work you need to complete.",
  },
  {
    category: "Features",
    question: "Does MyLife support reminders and calendar events?",
    answer:
      "MyLife has separate Reminders and Calendar modules. They are designed to help you keep track of important reminders, appointments and upcoming events.",
  },
  {
    category: "Features",
    question: "Can I track my income and expenses?",
    answer:
      "The Finance module is designed for recording income and expenses, organizing transactions by category and reviewing financial summaries and analytics.",
  },
  {
    category: "Features",
    question: "Can I track personal goals and habits?",
    answer:
      "Yes. The Goals module helps you organize personal objectives and monitor progress. The Habits module is designed to help you record recurring habits and build consistency.",
  },
  {
    category: "Features",
    question: "Can I save notes and write journal entries?",
    answer:
      "Yes. MyLife includes separate Notes and Journal modules. Use Notes to capture ideas and useful information, and Journal to record personal reflections and entries.",
  },
  {
    category: "Features",
    question: "Can I store personal documents?",
    answer:
      "MyLife includes a Documents module designed to organize personal document records. Available upload formats, storage limits and access behavior depend on the deployed application.",
  },
  {
    category: "Features",
    question: "What does the MyLife dashboard show?",
    answer:
      "The dashboard brings together an overview of important areas of your personal workspace, including tasks, upcoming events, reminders, financial activity, goals and habits.",
  },

  {
    category: "Account & data",
    question: "How does email verification work?",
    answer:
      "MyLife uses an email OTP verification flow as part of account authentication. A verification code is sent to your registered email address during the relevant account process.",
  },
  {
    category: "Account & data",
    question: "Can I access my information on different devices?",
    answer:
      "MyLife is built around cloud-backed user accounts. Cross-device availability and synchronization depend on the deployed application, account access and supported functionality.",
  },
  {
    category: "Account & data",
    question: "How do I reset my password?",
    answer:
      "The Android application includes a forgot-password and password-reset flow. Follow the instructions in the app to complete the process using your registered email address.",
  },
  {
    category: "Account & data",
    question: "Is my personal information secure?",
    answer:
      "MyLife uses account authentication and backend services to manage user information. You can read the Privacy Policy for details about data handling. No online service should be considered completely risk-free.",
  },
  {
    category: "Account & data",
    question: "Where can I report a problem or share feedback?",
    answer:
      "You can use the website's support, contact, feedback and report-issue sections as they become available. These pages will provide the appropriate ways to communicate questions and suggestions.",
  },
];

const categoryIcons = {
  "Getting started": Smartphone,
  Features: LayoutDashboard,
  "Account & data": ShieldCheck,
};

export function FAQPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState("All questions");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqs
      .map((faq, originalIndex) => ({
        ...faq,
        originalIndex,
      }))
      .filter((faq) => {
        const matchesCategory =
          activeCategory === "All questions" || faq.category === activeCategory;

        const matchesSearch =
          !query ||
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
      });
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setOpenIndex(null);
  };

  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="container">
        {/* Section heading */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e9e2f6] bg-[#faf8ff] px-3.5 py-2 text-xs font-semibold tracking-wide text-brand">
              <CircleHelp size={15} />
              HELP & INFORMATION
            </div>

            <h2 className="mt-6 text-3xl font-bold leading-[1.15] tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl">
              Questions about
              <br className="hidden sm:block" />
              <span className="gradient-text">MyLife? Start here.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-foreground-secondary sm:text-base sm:leading-8">
              Find helpful answers about the app, its features, your account and
              how MyLife is designed to work.
            </p>
          </div>
        </Reveal>

        {/* Main content */}
        <div className="mx-auto mt-12 grid max-w-6xl items-start gap-8 lg:mt-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
          {/* Left information panel */}
          <Reveal>
            <aside className="rounded-[24px] border border-[#eae5f1] bg-[#faf9fc] p-6 sm:p-8 lg:sticky lg:top-24">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#eee9ff] text-brand">
                <CircleHelp size={23} />
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                How can we help?
              </h3>

              <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                Whether you are just getting started or want to understand a
                particular feature, explore the answers to common MyLife
                questions.
              </p>

              {/* FAQ statistics */}
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#ebe6f2] bg-white p-4">
                  <p className="text-2xl font-bold tracking-tight text-foreground">
                    17
                  </p>
                  <p className="mt-1 text-xs text-foreground-muted">
                    Helpful answers
                  </p>
                </div>

                <div className="rounded-2xl border border-[#ebe6f2] bg-white p-4">
                  <p className="text-2xl font-bold tracking-tight text-foreground">
                    10
                  </p>
                  <p className="mt-1 text-xs text-foreground-muted">
                    App modules
                  </p>
                </div>
              </div>

              {/* Quick links */}
              <div className="mt-7 border-t border-[#eae5f1] pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-foreground-muted">
                  Explore MyLife
                </p>

                <div className="mt-4 space-y-3">
                  <Link
                    href="/features"
                    className="group flex items-center justify-between gap-3 text-sm font-medium text-foreground transition-colors hover:text-brand"
                  >
                    <span className="flex items-center gap-3">
                      <LayoutDashboard size={17} className="text-brand" />
                      Explore all features
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-foreground-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>

                  <Link
                    href="/about"
                    className="group flex items-center justify-between gap-3 text-sm font-medium text-foreground transition-colors hover:text-brand"
                  >
                    <span className="flex items-center gap-3">
                      <UserRound size={17} className="text-brand" />
                      About MyLife
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-foreground-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>

                  <Link
                    href="/roadmap"
                    className="group flex items-center justify-between gap-3 text-sm font-medium text-foreground transition-colors hover:text-brand"
                  >
                    <span className="flex items-center gap-3">
                      <Cloud size={17} className="text-brand" />
                      Project roadmap
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-foreground-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>

              {/* Support CTA */}
              <div className="mt-7 rounded-2xl bg-[#f0ebff] p-5">
                <p className="text-sm font-bold text-foreground">
                  Still have questions?
                </p>

                <p className="mt-1.5 text-xs leading-6 text-foreground-secondary">
                  Visit the support section to find more information.
                </p>

                <Link
                  href="/support"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-brand transition-colors hover:text-brand-dark"
                >
                  Visit support
                  <ArrowRight size={15} />
                </Link>
              </div>
            </aside>
          </Reveal>

          {/* Right FAQ panel */}
          <div className="min-w-0">
            {/* Search */}
            <Reveal>
              <div className="relative">
                <Search
                  size={19}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-foreground-muted"
                />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setOpenIndex(null);
                  }}
                  placeholder="Search questions..."
                  aria-label="Search frequently asked questions"
                  className="h-13 w-full rounded-2xl border border-[#e9e5ef] bg-white pl-12 pr-4 text-sm text-foreground outline-none transition-all placeholder:text-foreground-muted focus:border-brand/50 focus:ring-4 focus:ring-brand/10"
                />
              </div>
            </Reveal>

            {/* Category filters */}
            <Reveal delay={0.05}>
              <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
                {faqCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={activeCategory === category}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors",
                      activeCategory === category
                        ? "border-brand bg-brand text-white"
                        : "border-[#e9e5ef] bg-white text-foreground-secondary hover:border-brand/30 hover:text-brand",
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </Reveal>

            {/* Question list */}
            <div className="mt-5 space-y-3">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === faq.originalIndex;

                return (
                  <Reveal
                    key={faq.question}
                    delay={Math.min(index * 0.025, 0.15)}
                  >
                    <article
                      className={cn(
                        "overflow-hidden rounded-2xl border bg-white transition-all duration-200",
                        isOpen
                          ? "border-brand/30 shadow-[0_8px_28px_rgba(50,35,90,0.06)]"
                          : "border-[#eae6f0] hover:border-[#d9ccef]",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenIndex(isOpen ? null : faq.originalIndex)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left sm:px-6"
                      >
                        <span className="flex min-w-0 items-start gap-3.5">
                          <span
                            className={cn(
                              "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors",
                              isOpen
                                ? "bg-[#eee8ff] text-brand"
                                : "bg-[#f6f4f9] text-foreground-muted",
                            )}
                          >
                            <CircleHelp size={17} />
                          </span>

                          <span className="min-w-0">
                            <span className="block text-sm font-semibold leading-6 text-foreground sm:text-[15px]">
                              {faq.question}
                            </span>

                            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.1em] text-foreground-muted">
                              {faq.category}
                            </span>
                          </span>
                        </span>

                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-200",
                            isOpen
                              ? "rotate-180 bg-[#eee8ff] text-brand"
                              : "bg-[#f7f6f9] text-foreground-muted",
                          )}
                        >
                          <ChevronDown size={17} />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#f0edf4] px-4 pb-5 pt-4 sm:px-6 sm:pl-[4.5rem]">
                          <p className="text-sm leading-7 text-foreground-secondary">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </article>
                  </Reveal>
                );
              })}

              {/* Empty search result */}
              {filteredFaqs.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#ded7e9] bg-[#faf9fc] px-5 py-12 text-center">
                  <Search size={25} className="mx-auto text-foreground-muted" />

                  <h3 className="mt-4 text-base font-bold text-foreground">
                    No matching questions
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-foreground-secondary">
                    Try another search term or select a different category.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("All questions");
                      setOpenIndex(0);
                    }}
                    className="mt-4 text-sm font-semibold text-brand hover:text-brand-dark"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {/* Full FAQ link */}
            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-col gap-3 border-t border-[#eeeaf2] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-foreground-secondary">
                  Need more detailed answers?
                </p>

                <Link
                  href="/faq"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2 self-start sm:self-auto",
                  )}
                >
                  View all FAQs
                  <ArrowRight size={17} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
