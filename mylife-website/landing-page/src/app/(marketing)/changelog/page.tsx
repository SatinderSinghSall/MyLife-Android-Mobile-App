import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Layers3,
  LockKeyhole,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Changelog | MyLife",
  description:
    "Follow the development history of MyLife, including product foundations, backend engineering, Android development, feature modules, and ongoing improvements.",
  alternates: { canonical: "/changelog" },
  openGraph: {
    title: "MyLife Changelog",
    description:
      "A development history of the MyLife personal assistant application.",
    type: "website",
  },
};

const updates = [
  {
    id: "01",
    label: "Product foundation",
    title: "The MyLife project takes shape",
    description:
      "The product vision and technical foundation were established, defining the goal of bringing everyday personal management into one Android application.",
    icon: Layers3,
    category: "Planning & architecture",
    highlights: [
      "Defined the product vision and MVP scope",
      "Planned ten core application modules",
      "Selected Kotlin, Jetpack Compose, Node.js, Express, and MongoDB",
      "Established the cloud-first data approach",
    ],
  },
  {
    id: "02",
    label: "Backend engineering",
    title: "Backend foundation and authentication",
    description:
      "The backend foundation was implemented with a modular structure, database integration, and an email-based authentication workflow.",
    icon: LockKeyhole,
    category: "Backend",
    highlights: [
      "Node.js and Express application setup",
      "MongoDB database integration",
      "Email and password authentication",
      "Email OTP verification using Nodemailer",
      "JWT access and refresh token flow",
    ],
  },
  {
    id: "03",
    label: "Application services",
    title: "Core personal management modules",
    description:
      "Backend models and services were developed to support the different areas of the MyLife application.",
    icon: Database,
    category: "Backend modules",
    highlights: [
      "Tasks, reminders, and calendar events",
      "Transactions and financial analytics",
      "Goals and habit tracking",
      "Notes and journal entries",
      "Documents, dashboard, and supporting services",
    ],
  },
  {
    id: "04",
    label: "Android development",
    title: "The native mobile experience",
    description:
      "The Android application was developed using Kotlin and Jetpack Compose, with a Material 3 Expressive design direction.",
    icon: Smartphone,
    category: "Android",
    highlights: [
      "Native Android application structure",
      "Authentication and application navigation",
      "Core personal management screens",
      "Backend API integration",
      "Documents and journal/notes functionality",
    ],
  },
  {
    id: "05",
    label: "Integration & refinement",
    title: "Product integration and release preparation",
    description:
      "The focus moves toward improving reliability across the application, refining integrations, and preparing the product for distribution.",
    icon: Wrench,
    category: "Ongoing development",
    highlights: [
      "End-to-end integration review",
      "Reminder and in-app notification reliability",
      "Document storage deployment improvements",
      "Security and production-readiness checks",
      "Android release preparation",
    ],
  },
];

const principles = [
  {
    title: "Honest project history",
    description:
      "Development milestones are shown without inventing release dates, version numbers, or public launch announcements.",
  },
  {
    title: "Continuous improvement",
    description:
      "The changelog will evolve as meaningful features, fixes, and improvements are completed.",
  },
  {
    title: "Clear release information",
    description:
      "When public versions become available, their release dates and changes can be documented here.",
  },
];

export default function ChangelogPage() {
  return (
    <main className="overflow-hidden bg-white text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="grid items-end gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  Project updates
                </span>
              </div>

              <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Progress, improvements, and{" "}
                <span className="text-brand">what's changing.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                A record of the work behind MyLife — from its initial
                architecture and backend foundations to the Android application
                and ongoing product improvements.
              </p>
            </div>

            <div className="w-full rounded-xl border border-border bg-[#faf9ff] p-6 sm:p-7 lg:w-64">
              <div className="flex items-center gap-2 text-brand">
                <Sparkles size={17} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Development history
                </span>
              </div>
              <p className="mt-5 text-3xl font-semibold tracking-tight">
                {updates.length.toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-sm text-foreground-secondary">
                Documented milestones
              </p>
              <p className="mt-5 border-t border-border pt-4 text-xs leading-6 text-foreground-muted">
                Milestones, not numbered public software releases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="container mx-auto px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">Development timeline</p>
            <p className="mt-1 text-xs leading-6 text-foreground-secondary">
              A chronological overview of the project's major development areas.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/20 bg-[#faf9ff] px-3 py-2 text-xs font-medium text-brand">
            <span className="h-2 w-2 rounded-full bg-brand" />
            Project in development
          </span>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="relative">
              <div className="absolute bottom-8 left-[17px] top-8 w-px bg-border sm:left-[23px]" />

              <div className="space-y-6 sm:space-y-8">
                {updates.map((update, index) => {
                  const Icon = update.icon;
                  const isCurrent = index === updates.length - 1;

                  return (
                    <article
                      key={update.id}
                      className="relative grid grid-cols-[36px_minmax(0,1fr)] gap-4 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-6"
                    >
                      <div className="relative z-10 flex justify-center">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full border-[4px] border-[#faf9fc] sm:h-12 sm:w-12 ${
                            isCurrent
                              ? "bg-brand text-white"
                              : "bg-emerald-600 text-white"
                          }`}
                        >
                          {isCurrent ? (
                            <Icon size={17} />
                          ) : (
                            <Check size={17} strokeWidth={3} />
                          )}
                        </div>
                      </div>

                      <div
                        className={`min-w-0 rounded-xl border bg-white p-5 sm:p-7 lg:p-8 ${
                          isCurrent
                            ? "border-brand/30 shadow-[0_5px_24px_rgba(91,55,190,0.05)]"
                            : "border-border"
                        }`}
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-semibold text-brand">
                              {update.id}
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                              {update.label}
                            </span>
                          </div>

                          <span
                            className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold ${
                              isCurrent
                                ? "border-brand/20 bg-[#f2edff] text-brand"
                                : "border-emerald-200 bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isCurrent ? "bg-brand" : "bg-emerald-600"
                              }`}
                            />
                            {isCurrent ? "Ongoing" : "Milestone completed"}
                          </span>
                        </div>

                        <h2 className="mt-5 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                          {update.title}
                        </h2>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground-secondary">
                          {update.description}
                        </p>

                        <div className="mt-7 border-t border-border pt-6">
                          <div className="mb-4 flex items-center gap-2">
                            <Code2 size={15} className="text-brand" />
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                              {update.category}
                            </h3>
                          </div>

                          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                            {update.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2.5 text-xs leading-6 text-foreground-secondary"
                              >
                                <Check
                                  size={14}
                                  className="mt-1 shrink-0 text-brand"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Changelog principles */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Keeping track
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            A useful record, not just a list of releases.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {principles.map((principle, index) => (
            <article
              key={principle.title}
              className="rounded-xl border border-border p-6 sm:p-7"
            >
              <span className="text-xs font-semibold text-brand">
                0{index + 1}
              </span>
              <h3 className="mt-5 text-base font-semibold">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-[#faf9ff]">
        <div className="container mx-auto px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Explore the project
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Every improvement moves the product forward.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-foreground-secondary sm:text-base">
            Discover the project architecture, technical foundation, and
            development direction behind MyLife.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/project"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Explore MyLife
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/roadmap"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
            >
              View roadmap
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
