import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  Database,
  Layers3,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "MyLife Project | All-in-One Personal Assistant",
  description:
    "Explore MyLife, an all-in-one personal assistant application designed to bring tasks, reminders, finance, goals, habits, notes, journal, documents, and calendar events together.",
  alternates: {
    canonical: "/project",
  },
  openGraph: {
    title: "MyLife — Project Overview",
    description:
      "Discover the vision, features, technology, and architecture behind MyLife.",
    type: "website",
  },
};

const modules = [
  {
    number: "01",
    name: "Task Management",
    description:
      "Organise daily responsibilities, manage priorities, and keep track of progress.",
    href: "/features/tasks",
  },
  {
    number: "02",
    name: "Reminders",
    description:
      "Create reminders and manage upcoming responsibilities with scheduled notifications.",
    href: "/features/reminders",
  },
  {
    number: "03",
    name: "Calendar & Events",
    description:
      "Keep important dates, appointments, and events organised in one place.",
    href: "/features/calendar",
  },
  {
    number: "04",
    name: "Expense Tracking",
    description:
      "Record income and expenses and understand personal financial activity.",
    href: "/features/finance",
  },
  {
    number: "05",
    name: "Goal Tracking",
    description:
      "Define meaningful goals, monitor progress, and stay focused on milestones.",
    href: "/features/goals",
  },
  {
    number: "06",
    name: "Habit Tracking",
    description:
      "Build consistent routines and monitor everyday habit progress.",
    href: "/features/habits",
  },
  {
    number: "07",
    name: "Notes",
    description: "Capture useful information, ideas, and everyday thoughts.",
    href: "/features/notes",
  },
  {
    number: "08",
    name: "Journal",
    description: "Maintain personal entries and keep a record of experiences.",
    href: "/features/journal",
  },
  {
    number: "09",
    name: "Document Storage",
    description: "Keep important personal documents organised and accessible.",
    href: "/features/documents",
  },
  {
    number: "10",
    name: "Dashboard",
    description:
      "Get an overview of important activities, tasks, events, and personal progress.",
    href: "/features/dashboard",
  },
];

const architecture = [
  {
    icon: Smartphone,
    title: "Android application",
    subtitle: "Kotlin · Jetpack Compose · Material 3",
    description:
      "The mobile application provides the main user experience, with dedicated screens and workflows for each personal management module.",
  },
  {
    icon: Code2,
    title: "Backend services",
    subtitle: "Node.js · Express.js · JavaScript",
    description:
      "The backend handles authentication, business logic, API requests, validation, and communication between the mobile application and database.",
  },
  {
    icon: Database,
    title: "Database",
    subtitle: "MongoDB · MongoDB Atlas",
    description:
      "A document-oriented database stores application data and supports the different modules and individual user accounts.",
  },
  {
    icon: Cloud,
    title: "Cloud infrastructure",
    subtitle: "Vercel · Cloud services",
    description:
      "The backend is deployed as a cloud-hosted service, with MongoDB Atlas providing managed database hosting.",
  },
];

const principles = [
  {
    title: "One connected experience",
    description:
      "Bring everyday personal management activities together instead of relying on many disconnected applications.",
  },
  {
    title: "Modular by design",
    description:
      "Keep each feature organised as an independent module while allowing relevant information to work together.",
  },
  {
    title: "Personal data ownership",
    description:
      "Support individual accounts and user-specific data, with authentication and access controls built into the application.",
  },
  {
    title: "Room to grow",
    description:
      "Build a foundation that can be extended with new features, integrations, and improvements over time.",
  },
];

export default function ProjectPage() {
  return (
    <main className="overflow-hidden bg-white text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  The project
                </span>
              </div>

              <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Your everyday life,{" "}
                <span className="text-brand">better organised.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                MyLife is an all-in-one personal assistant application designed
                to bring everyday planning, personal organisation, financial
                tracking, and productivity into one connected experience.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/features"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Explore all features
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/architecture"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
                >
                  View architecture
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-foreground-secondary">
                <span className="inline-flex items-center gap-2">
                  <Smartphone size={16} className="text-brand" />
                  Android application
                </span>
                <span className="inline-flex items-center gap-2">
                  <Cloud size={16} className="text-brand" />
                  Cloud-connected backend
                </span>
              </div>
            </div>

            {/* Product identity panel */}
            <div className="mx-auto w-full max-w-md lg:ml-auto">
              <div className="rounded-2xl border border-border bg-[#faf9ff] p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                    Product overview
                  </span>
                  <span className="rounded-full border border-brand/20 bg-white px-3 py-1 text-xs font-medium text-brand">
                    MyLife
                  </span>
                </div>

                <div className="my-10 flex justify-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-[28px] bg-brand text-white shadow-[0_12px_35px_rgba(91,55,190,0.2)]">
                    <Layers3 size={54} strokeWidth={1.5} />
                  </div>
                </div>

                <h2 className="text-center text-2xl font-semibold tracking-tight">
                  One place for everyday life.
                </h2>
                <p className="mx-auto mt-3 max-w-xs text-center text-sm leading-7 text-foreground-secondary">
                  A collection of personal productivity tools, designed to work
                  together in one application.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  {[
                    "Productivity",
                    "Organisation",
                    "Personal finance",
                    "Daily planning",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-border bg-white px-3 py-3 text-center text-xs font-medium text-foreground-secondary"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project overview */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              01 / Overview
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Why MyLife exists.
            </h2>
          </div>

          <div className="max-w-3xl space-y-6 text-base leading-8 text-foreground-secondary">
            <p>
              Daily life involves managing many different things: tasks,
              appointments, reminders, expenses, goals, habits, notes, and
              important documents. These activities are often spread across
              separate applications and tools.
            </p>
            <p>
              MyLife is being developed to bring these activities together
              through a single mobile application. The goal is to make everyday
              personal organisation more structured, accessible, and convenient.
            </p>
            <p>
              Rather than focusing on only one productivity feature, the project
              follows a modular approach. Each module serves a particular
              purpose while contributing to a broader personal assistant
              experience.
            </p>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              02 / Product modules
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Ten areas. One connected application.
            </h2>
            <p className="mt-4 leading-7 text-foreground-secondary">
              MyLife is organised around the following core areas of personal
              management.
            </p>
          </div>

          <div className="mt-12 grid gap-x-10 md:grid-cols-2">
            {modules.map((module) => (
              <Link
                key={module.number}
                href={module.href}
                className="group grid grid-cols-[42px_1fr_20px] gap-4 border-t border-border py-6 transition hover:border-brand/40"
              >
                <span className="pt-1 text-xs font-medium tabular-nums text-foreground-muted">
                  {module.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold transition group-hover:text-brand">
                    {module.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-foreground-secondary">
                    {module.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={17}
                  className="mt-1 text-foreground-muted transition group-hover:text-brand"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture summary */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            03 / Technical foundation
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Built with a modern application architecture.
          </h2>
          <p className="mt-4 leading-7 text-foreground-secondary">
            The project separates the Android experience, backend services, and
            data layer to keep responsibilities organised and make future
            development easier.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {architecture.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-xl border border-border p-6 sm:p-8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon size={21} />
                </div>
                <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-xs font-semibold tracking-wide text-brand">
                  {item.subtitle}
                </p>
                <p className="mt-4 text-sm leading-7 text-foreground-secondary">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-[#faf9ff] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                Want to understand the system in more detail?
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground-secondary">
                Explore the technical architecture, components, and data flow
                behind MyLife.
              </p>
            </div>
            <Link
              href="/architecture"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:underline"
            >
              Explore architecture
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                04 / Project principles
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                The thinking behind the product.
              </h2>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {principles.map((item, index) => (
                <div
                  key={item.title}
                  className="grid gap-3 py-7 sm:grid-cols-[45px_1fr]"
                >
                  <span className="text-sm font-medium text-brand">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-7 text-foreground-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security and account model */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-8 rounded-2xl border border-border p-7 sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <ShieldCheck size={27} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Account and data foundation
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Designed around individual user accounts.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground-secondary">
              MyLife uses email and password authentication with email OTP
              verification. Its backend is structured to associate personal
              application data with individual user accounts and protect
              authenticated API access.
            </p>
          </div>
          <Link
            href="/technology"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            Technology details
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-border bg-[#faf9ff]">
        <div className="container mx-auto px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Explore MyLife
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            A more organised way to manage everyday life.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-foreground-secondary">
            Discover the individual modules, see how they work, and explore the
            technology behind the project.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/features"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Explore features
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/roadmap"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
            >
              View development roadmap
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
