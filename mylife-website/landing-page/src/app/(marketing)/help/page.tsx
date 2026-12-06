"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ChevronRight,
  CircleHelp,
  FileText,
  Folder,
  Goal,
  Heart,
  LayoutDashboard,
  Lightbulb,
  MessageCircle,
  Search,
  ShieldCheck,
  Wallet,
  X,
  Bell,
} from "lucide-react";

const helpCategories = [
  {
    name: "Getting started",
    description: "Learn the basics and set up your MyLife account.",
    icon: BookOpen,
    articles: [
      {
        title: "Introducing MyLife",
        description:
          "Understand the purpose and main areas of the application.",
        href: "/faq",
        readTime: "3 min read",
      },
      {
        title: "Creating your account",
        description: "Learn about registration and email verification.",
        href: "/faq",
        readTime: "3 min read",
      },
      {
        title: "Understanding the dashboard",
        description: "Get familiar with your personal workspace.",
        href: "/features/dashboard",
        readTime: "4 min read",
      },
    ],
  },
  {
    name: "Tasks and reminders",
    description: "Organize your responsibilities and stay on schedule.",
    icon: CheckSquare,
    articles: [
      {
        title: "Managing your tasks",
        description: "Explore task organization and task management.",
        href: "/features/tasks",
        readTime: "4 min read",
      },
      {
        title: "Understanding reminders",
        description: "Learn how to organize important reminders.",
        href: "/features/reminders",
        readTime: "3 min read",
      },
      {
        title: "Organizing calendar events",
        description: "Explore your calendar and scheduled events.",
        href: "/features/calendar",
        readTime: "4 min read",
      },
    ],
  },
  {
    name: "Personal organization",
    description: "Build routines, track progress and capture information.",
    icon: Goal,
    articles: [
      {
        title: "Tracking personal goals",
        description: "Learn about goal organization and progress.",
        href: "/features/goals",
        readTime: "3 min read",
      },
      {
        title: "Building consistent habits",
        description: "Explore habit tracking and daily progress.",
        href: "/features/habits",
        readTime: "3 min read",
      },
      {
        title: "Organizing notes",
        description: "Keep useful information organized in one place.",
        href: "/features/notes",
        readTime: "3 min read",
      },
      {
        title: "Using your personal journal",
        description: "Learn about journal entries and personal reflections.",
        href: "/features/journal",
        readTime: "3 min read",
      },
    ],
  },
  {
    name: "Finance and documents",
    description: "Understand your financial records and personal files.",
    icon: Wallet,
    articles: [
      {
        title: "Managing your finances",
        description: "Explore income, expenses and financial summaries.",
        href: "/features/finance",
        readTime: "4 min read",
      },
      {
        title: "Managing personal documents",
        description: "Learn about the document management module.",
        href: "/features/documents",
        readTime: "3 min read",
      },
    ],
  },
  {
    name: "Account and security",
    description: "Find information about accounts and personal data.",
    icon: ShieldCheck,
    articles: [
      {
        title: "Email verification",
        description: "Understand the account verification process.",
        href: "/faq",
        readTime: "2 min read",
      },
      {
        title: "Account and profile settings",
        description: "Learn about your profile and application preferences.",
        href: "/faq",
        readTime: "3 min read",
      },
      {
        title: "Personal data and privacy",
        description: "Read about data handling and privacy information.",
        href: "/privacy-policy",
        readTime: "5 min read",
      },
    ],
  },
  {
    name: "Troubleshooting",
    description: "Find help for common questions and technical problems.",
    icon: Lightbulb,
    articles: [
      {
        title: "Trouble signing in",
        description: "Things to check when you cannot access your account.",
        href: "/faq",
        readTime: "2 min read",
      },
      {
        title: "Email verification problems",
        description: "What to check when a verification email does not arrive.",
        href: "/faq",
        readTime: "2 min read",
      },
      {
        title: "Reporting an application issue",
        description: "Learn how to report a problem with MyLife.",
        href: "/report-issue",
        readTime: "3 min read",
      },
    ],
  },
];

const quickLinks = [
  {
    title: "Dashboard",
    description: "Your personal workspace",
    href: "/features/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Calendar",
    description: "Events and schedules",
    href: "/features/calendar",
    icon: CalendarDays,
  },
  {
    title: "Finance",
    description: "Income and expenses",
    href: "/features/finance",
    icon: Wallet,
  },
  {
    title: "Documents",
    description: "Personal document management",
    href: "/features/documents",
    icon: Folder,
  },
];

type HelpArticle = {
  title: string;
  description: string;
  href: string;
  readTime: string;
};

export default function HelpPage() {
  const [search, setSearch] = useState("");

  const allArticles = useMemo(
    () =>
      helpCategories.flatMap((category) =>
        category.articles.map((article) => ({
          ...article,
          category: category.name,
        })),
      ),
    [],
  );

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return [];

    return allArticles.filter((article) =>
      [article.title, article.description, article.category].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [search, allArticles]);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-16 text-center sm:py-20 lg:py-24">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-[#e8e0fa] bg-white text-[#7654e8] shadow-sm">
            <BookOpen size={23} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#7654e8]">
            MyLife resources
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-[-1.8px] text-[#211c2c] sm:text-5xl lg:text-[58px] lg:leading-[1.12]">
            MyLife
            <span className="text-[#7654e8]"> Help Centre.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#777180] sm:text-base">
            Find your way around MyLife. Explore feature guides, account
            information and helpful resources for your everyday workspace.
          </p>

          {/* Search */}
          <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-2xl border border-[#e7e2ed] bg-white px-4 py-3.5 shadow-[0_5px_20px_rgba(35,25,60,0.04)] focus-within:border-[#a58bea] focus-within:ring-4 focus-within:ring-[#7654e8]/10">
            <Search size={19} className="shrink-0 text-[#958da0]" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search help articles..."
              aria-label="Search help articles"
              className="min-w-0 flex-1 bg-transparent text-sm text-[#302a3b] outline-none placeholder:text-[#a49eac]"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="rounded-lg p-1 text-[#938b9f] hover:bg-[#f3effa] hover:text-[#7654e8]"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <p className="mt-4 text-xs text-[#96909e]">
            Browse guides by topic or search for something specific.
          </p>
        </div>
      </section>

      {/* Search results */}
      {search.trim() && (
        <section className="container pt-12">
          <div className="mx-auto max-w-5xl">
            <div className="flex items-center justify-between border-b border-[#eeeaf4] pb-4">
              <div>
                <h2 className="text-xl font-bold text-[#292333]">
                  Search results
                </h2>
                <p className="mt-1 text-xs text-[#8b8493]">
                  {filteredArticles.length}{" "}
                  {filteredArticles.length === 1 ? "result" : "results"} found
                </p>
              </div>
            </div>

            {filteredArticles.length > 0 ? (
              <div className="mt-4 divide-y divide-[#eeeaf4]">
                {filteredArticles.map((article) => (
                  <Link
                    key={article.title}
                    href={article.href}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9479dc]">
                        {article.category}
                      </p>
                      <h3 className="mt-1.5 text-sm font-semibold text-[#302a3b] group-hover:text-[#7654e8]">
                        {article.title}
                      </h3>
                      <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                        {article.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#aaa3b2] transition-colors group-hover:text-[#7654e8]"
                    />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <Search className="mx-auto text-[#a49bae]" size={25} />
                <h3 className="mt-4 font-semibold text-[#302a3b]">
                  No matching guides found
                </h3>
                <p className="mt-2 text-sm text-[#827b8b]">
                  Try a different search term or browse the topics below.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Help categories */}
      <section className="container py-14 sm:py-16 lg:py-20">
        <div className="mb-9 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7654e8]">
            Browse resources
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#292333] sm:text-3xl">
            Find help by topic
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#777180]">
            Select an area of MyLife to explore the related guides and
            information.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {helpCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.name}
                className="rounded-2xl border border-[#eae6f0] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#d8ccf3] hover:shadow-[0_10px_25px_rgba(35,25,60,0.05)] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#f5f1ff] text-[#7654e8]">
                    <Icon size={21} />
                  </div>

                  <span className="text-xs font-medium text-[#a099a9]">
                    {category.articles.length} guides
                  </span>
                </div>

                <h3 className="mt-5 text-base font-bold text-[#302a3b]">
                  {category.name}
                </h3>

                <p className="mt-2 min-h-[44px] text-xs leading-6 text-[#827b8b]">
                  {category.description}
                </p>

                <div className="mt-5 border-t border-[#eeeaf4] pt-4">
                  <ul className="space-y-3">
                    {category.articles.map((article) => (
                      <li key={article.title}>
                        <Link
                          href={article.href}
                          className="group flex items-start justify-between gap-3 text-xs font-medium leading-5 text-[#5b5565] transition-colors hover:text-[#7654e8]"
                        >
                          <span>{article.title}</span>
                          <ChevronRight
                            size={15}
                            className="mt-0.5 shrink-0 text-[#aaa3b2] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7654e8]"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick access */}
      <section className="border-y border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-14 sm:py-16">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7654e8]">
              Quick access
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#292333]">
              Explore MyLife modules
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-xl border border-[#eae6f0] bg-white p-4 transition-all hover:border-[#d8ccf3] hover:shadow-sm sm:p-5"
                >
                  <Icon size={21} className="text-[#7654e8]" />
                  <h3 className="mt-4 text-sm font-bold text-[#302a3b]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-5 text-[#898293]">
                    {item.description}
                  </p>
                  <ArrowUpRight
                    size={15}
                    className="mt-4 text-[#a49bae] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7654e8]"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container py-16 sm:py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#eae6f0] bg-white px-6 py-10 text-center sm:px-10 sm:py-12">
          <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-[#f5f1ff] text-[#7654e8]">
            <MessageCircle size={21} />
          </div>

          <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#292333]">
            Still need a hand?
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#777180]">
            If you cannot find the information you need, visit our FAQ or send a
            message through the contact page.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 min-[430px]:flex-row">
            <Link
              href="/faq"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#e5dfed] px-5 text-sm font-semibold text-[#40394b] transition-colors hover:bg-[#faf9fc]"
            >
              Browse FAQs
              <ArrowUpRight size={15} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#7654e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#6845d8]"
            >
              Contact us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
