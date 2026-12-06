"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CircleHelp,
  FileText,
  Search,
  ShieldCheck,
  Smartphone,
  Wallet,
  X,
} from "lucide-react";

const categories = [
  "All questions",
  "Getting started",
  "Features",
  "Account & data",
  "Troubleshooting",
];

const faqs = [
  {
    category: "Getting started",
    question: "What is MyLife?",
    answer:
      "MyLife is an all-in-one personal assistant Android application designed to help you organize everyday activities in one place. It brings tasks, reminders, calendar events, finances, goals, habits, notes, journal entries and documents together.",
  },
  {
    category: "Getting started",
    question: "Which platform is MyLife available on?",
    answer:
      "MyLife is being developed as an Android application. This website provides product information, feature details, documentation and support resources.",
  },
  {
    category: "Getting started",
    question: "How do I get started with MyLife?",
    answer:
      "Create an account using your email address and password, complete the email verification process, and sign in to start using the available features.",
  },
  {
    category: "Getting started",
    question: "Do I need an account to use MyLife?",
    answer:
      "MyLife uses account-based access. You need to register and verify your email address before accessing your personal workspace.",
  },
  {
    category: "Features",
    question: "What can I manage with MyLife?",
    answer:
      "MyLife brings together ten main areas: dashboard, tasks, reminders, calendar events, finance, goals, habits, notes, journal and documents.",
  },
  {
    category: "Features",
    question: "Can I organize my daily tasks?",
    answer:
      "Yes. The Tasks module helps you create and manage tasks, organize your work and keep track of your progress.",
  },
  {
    category: "Features",
    question: "How do reminders and calendar events work?",
    answer:
      "The Reminders module helps you keep track of things you need to remember. The Calendar module helps you organize events and view your schedule.",
  },
  {
    category: "Features",
    question: "Can I track income and expenses?",
    answer:
      "Yes. The Finance module supports transaction management and financial summaries, including income, expenses and category-based analytics.",
  },
  {
    category: "Features",
    question: "Can I track personal goals and habits?",
    answer:
      "Yes. Use Goals to organize personal objectives and Habits to monitor recurring activities and your progress.",
  },
  {
    category: "Features",
    question: "What is the difference between Notes and Journal?",
    answer:
      "Notes are intended for capturing and organizing information. Journal entries are intended for personal reflections and maintaining a record of your experiences.",
  },
  {
    category: "Features",
    question: "Can I store documents in MyLife?",
    answer:
      "MyLife includes a Documents module for managing personal documents and their associated information.",
  },
  {
    category: "Features",
    question: "What does the dashboard show?",
    answer:
      "The dashboard brings together useful information from your personal workspace, including tasks, upcoming events, reminders, expenses, goals and habits.",
  },
  {
    category: "Account & data",
    question: "Why do I need to verify my email?",
    answer:
      "Email verification confirms access to the email address used during registration and is part of the account registration process.",
  },
  {
    category: "Account & data",
    question: "Can I access my account from multiple devices?",
    answer:
      "MyLife is designed around user accounts and cloud-based data storage. Actual device access depends on the availability and configuration of the application.",
  },
  {
    category: "Account & data",
    question: "How can I manage my account?",
    answer:
      "MyLife includes profile and settings functionality for managing account information and application preferences.",
  },
  {
    category: "Troubleshooting",
    question: "I cannot sign in. What should I do?",
    answer:
      "Check that your email address and password are correct. If you have not completed email verification, finish that process first. If the problem continues, contact support.",
  },
  {
    category: "Troubleshooting",
    question: "I did not receive my verification email. What should I do?",
    answer:
      "Check your spam or junk folder and confirm that you entered the correct email address. If the message still does not arrive, contact support.",
  },
  {
    category: "Troubleshooting",
    question: "How can I report a problem or suggest an improvement?",
    answer:
      "You can use the Feedback page to share suggestions or the Report an Issue page to describe a problem. You can also contact the MyLife team.",
  },
];

export default function FAQPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All questions");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesCategory =
        activeCategory === "All questions" || faq.category === activeCategory;

      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setOpenIndex(null);
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-16 text-center sm:py-20 lg:py-24">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-[#e8e0fa] bg-white text-[#7654e8] shadow-sm">
            <CircleHelp size={23} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#7654e8]">
            Help & resources
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-[-1.8px] text-[#211c2c] sm:text-5xl lg:text-[58px] lg:leading-[1.12]">
            Frequently asked
            <span className="text-[#7654e8]"> questions.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#777180] sm:text-base">
            Find answers about MyLife, its features, your account and common
            questions. Search the help topics below to find what you need.
          </p>

          <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-2xl border border-[#e7e2ed] bg-white px-4 py-3.5 shadow-[0_5px_20px_rgba(35,25,60,0.04)] transition-all focus-within:border-[#a58bea] focus-within:ring-4 focus-within:ring-[#7654e8]/10">
            <Search size={19} className="shrink-0 text-[#958da0]" />

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setOpenIndex(null);
              }}
              placeholder="Search questions and answers..."
              aria-label="Search frequently asked questions"
              className="min-w-0 flex-1 bg-transparent text-sm text-[#302a3b] outline-none placeholder:text-[#a49eac]"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="rounded-lg p-1 text-[#938b9f] transition-colors hover:bg-[#f3effa] hover:text-[#7654e8]"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <p className="mt-4 text-xs text-[#96909e]">
            {faqs.length} helpful answers across {categories.length - 1} topics
          </p>
        </div>
      </section>

      {/* FAQ content */}
      <section className="container py-14 sm:py-16 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[245px_minmax(0,1fr)] lg:gap-16">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28">
            <h2 className="text-sm font-bold text-[#302a3b]">
              Browse by topic
            </h2>

            <div className="mt-5 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {categories.map((category) => {
                const active = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`shrink-0 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#f1edfc] text-[#6846d5]"
                        : "text-[#777180] hover:bg-[#f8f6fb] hover:text-[#302a3b]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 hidden rounded-2xl border border-[#eeeaf4] bg-[#faf9fc] p-5 lg:block">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white text-[#7654e8] shadow-sm">
                <ShieldCheck size={19} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-[#302a3b]">
                Still need help?
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#827b8b]">
                If you cannot find the answer, get in touch with the MyLife
                support team.
              </p>

              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
              >
                Contact support
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </aside>

          {/* Questions */}
          <div className="min-w-0">
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#eeeaf4] pb-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[#292333]">
                  {activeCategory === "All questions"
                    ? "All questions"
                    : activeCategory}
                </h2>
                <p className="mt-1 text-xs text-[#8b8493]">
                  {filteredFaqs.length}{" "}
                  {filteredFaqs.length === 1 ? "answer" : "answers"} found
                </p>
              </div>
            </div>

            {filteredFaqs.length > 0 ? (
              <div className="divide-y divide-[#eeeaf4] border-b border-[#eeeaf4]">
                {filteredFaqs.map((faq, index) => {
                  const isOpen = openIndex === index;

                  return (
                    <article key={faq.question} className="py-1">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-5 py-5 text-left"
                      >
                        <span className="min-w-0">
                          <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#9479dc]">
                            {faq.category}
                          </span>
                          <span className="block text-[14px] font-semibold leading-6 text-[#302a3b] transition-colors hover:text-[#7654e8] sm:text-[15px]">
                            {faq.question}
                          </span>
                        </span>

                        <span
                          className={`flex size-8 shrink-0 items-center justify-center rounded-full border border-[#eeeaf4] text-[#81798d] transition-all ${
                            isOpen
                              ? "rotate-180 border-[#e4dcf7] bg-[#f5f1fd] text-[#7654e8]"
                              : "bg-white"
                          }`}
                        >
                          <ChevronDown size={17} />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="max-w-2xl pb-6 pr-10 text-[13px] leading-7 text-[#777180] sm:text-sm">
                          {faq.answer}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#ded7e9] bg-[#faf9fc] px-5 py-14 text-center">
                <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-white text-[#8a7bb0] shadow-sm">
                  <Search size={19} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#302a3b]">
                  No matching questions
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#827b8b]">
                  Try another search term or select a different category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All questions");
                    setOpenIndex(0);
                  }}
                  className="mt-5 text-sm font-semibold text-[#7654e8] hover:text-[#6240d0]"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* More help */}
      <section className="border-t border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-14 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#7654e8]">
              More assistance
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#292333] sm:text-3xl">
              We're here to help.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#777180]">
              Explore the support resources or get in touch if you need
              assistance with MyLife.
            </p>
          </div>

          <div className="mx-auto mt-9 grid max-w-4xl gap-4 sm:grid-cols-3">
            <Link
              href="/help"
              className="group rounded-2xl border border-[#eae6f0] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#d8ccf3] hover:shadow-[0_10px_25px_rgba(35,25,60,0.05)]"
            >
              <FileText size={21} className="text-[#7654e8]" />
              <h3 className="mt-4 text-sm font-bold text-[#302a3b]">
                Help centre
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#827b8b]">
                Browse guides and helpful information.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#7654e8]">
                Explore help
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>

            <Link
              href="/contact"
              className="group rounded-2xl border border-[#eae6f0] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#d8ccf3] hover:shadow-[0_10px_25px_rgba(35,25,60,0.05)]"
            >
              <Smartphone size={21} className="text-[#7654e8]" />
              <h3 className="mt-4 text-sm font-bold text-[#302a3b]">
                Contact us
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#827b8b]">
                Get in touch with the MyLife team.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#7654e8]">
                Contact support
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>

            <Link
              href="/feedback"
              className="group rounded-2xl border border-[#eae6f0] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#d8ccf3] hover:shadow-[0_10px_25px_rgba(35,25,60,0.05)]"
            >
              <Wallet size={21} className="text-[#7654e8]" />
              <h3 className="mt-4 text-sm font-bold text-[#302a3b]">
                Share feedback
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#827b8b]">
                Share ideas and suggestions for improvement.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#7654e8]">
                Send feedback
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
