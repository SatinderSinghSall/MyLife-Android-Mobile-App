import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Circle,
  Clock3,
  Code2,
  Database,
  Layers3,
  Rocket,
  ShieldCheck,
  Smartphone,
  Target,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Development Roadmap | MyLife",
  description:
    "Explore the MyLife development roadmap, including product planning, backend engineering, Android development, integrations, testing, and future improvements.",
  alternates: {
    canonical: "/roadmap",
  },
  openGraph: {
    title: "MyLife Development Roadmap",
    description:
      "Follow the development journey and future direction of the MyLife personal assistant application.",
    type: "website",
  },
};

type StageStatus = "completed" | "current" | "planned";

const stages: {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  status: StageStatus;
  icon: typeof Code2;
  deliverables: string[];
}[] = [
  {
    number: "01",
    title: "Product planning & architecture",
    subtitle: "Foundation",
    description:
      "Define the product vision, core modules, technical decisions, data architecture, and development approach.",
    status: "completed",
    icon: Target,
    deliverables: [
      "Product scope and MVP planning",
      "Ten core application modules",
      "Technology stack selection",
      "Database and API architecture",
    ],
  },
  {
    number: "02",
    title: "Backend foundation & authentication",
    subtitle: "Backend engineering",
    description:
      "Establish the backend infrastructure and implement the account system, authentication, verification, and protected API foundations.",
    status: "completed",
    icon: ShieldCheck,
    deliverables: [
      "Node.js and Express setup",
      "MongoDB integration",
      "Email and password authentication",
      "Email OTP verification",
      "JWT access and refresh tokens",
    ],
  },
  {
    number: "03",
    title: "Core backend modules",
    subtitle: "Application services",
    description:
      "Build the APIs, data models, and business logic that support the main personal management modules.",
    status: "completed",
    icon: Database,
    deliverables: [
      "Tasks, reminders, and events",
      "Transactions and financial analytics",
      "Goals and habits",
      "Notes and journal",
      "Documents and dashboard services",
    ],
  },
  {
    number: "04",
    title: "Android application",
    subtitle: "Mobile development",
    description:
      "Build the native Android application and connect the user interface to the backend services.",
    status: "completed",
    icon: Smartphone,
    deliverables: [
      "Kotlin and Jetpack Compose",
      "Material 3 Expressive interface",
      "Authentication and navigation",
      "Core module screens",
      "Backend API integration",
    ],
  },
  {
    number: "05",
    title: "Product integration & refinement",
    subtitle: "Current development focus",
    description:
      "Refine the connected application experience, review module behaviour, improve reliability, and prepare the product for release.",
    status: "current",
    icon: Workflow,
    deliverables: [
      "End-to-end application testing",
      "Backend and Android integration review",
      "Reminder and in-app notification reliability",
      "Document storage deployment improvements",
      "Security and performance checks",
    ],
  },
  {
    number: "06",
    title: "Release preparation",
    subtitle: "Quality & launch",
    description:
      "Complete release checks, prepare the Android distribution package, and organise the application for public availability.",
    status: "planned",
    icon: Rocket,
    deliverables: [
      "Production environment verification",
      "Signed Android App Bundle",
      "Play Store listing and assets",
      "Privacy and policy review",
      "Release testing and launch",
    ],
  },
  {
    number: "07",
    title: "Future improvements",
    subtitle: "Product evolution",
    description:
      "Expand the infrastructure and introduce additional capabilities as the product and its user needs evolve.",
    status: "planned",
    icon: Layers3,
    deliverables: [
      "Firebase Cloud Messaging integration",
      "Reliable background scheduling",
      "Persistent cloud document storage",
      "Additional integrations and automation",
      "Performance and usability improvements",
    ],
  },
];

const statusConfig = {
  completed: {
    label: "Completed",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    marker: "bg-emerald-600",
  },
  current: {
    label: "In progress",
    className: "bg-[#f2edff] text-brand border-brand/20",
    marker: "bg-brand",
  },
  planned: {
    label: "Planned",
    className: "bg-slate-50 text-slate-600 border-slate-200",
    marker: "bg-slate-300",
  },
};

const futurePriorities = [
  {
    title: "Reliable background services",
    description:
      "Improve scheduled processing and reminder execution beyond the current deployment setup.",
  },
  {
    title: "Push notifications",
    description:
      "Integrate Firebase Cloud Messaging for device-level notification delivery.",
  },
  {
    title: "Persistent document storage",
    description:
      "Use dedicated cloud object storage for reliable document uploads and downloads.",
  },
  {
    title: "Continuous product improvement",
    description:
      "Refine performance, usability, accessibility, and the overall personal assistant experience.",
  },
];

function StatusBadge({ status }: { status: StageStatus }) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${config.className}`}
    >
      {status === "completed" ? (
        <Check size={12} strokeWidth={3} />
      ) : status === "current" ? (
        <Clock3 size={12} />
      ) : (
        <Circle size={9} />
      )}
      {config.label}
    </span>
  );
}

export default function RoadmapPage() {
  const completedCount = stages.filter(
    (stage) => stage.status === "completed",
  ).length;

  const currentCount = stages.filter(
    (stage) => stage.status === "current",
  ).length;

  const plannedCount = stages.filter(
    (stage) => stage.status === "planned",
  ).length;

  return (
    <main className="overflow-hidden bg-white text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  Development roadmap
                </span>
              </div>

              <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Building MyLife,{" "}
                <span className="text-brand">step by step.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                Follow the development journey behind MyLife — from the initial
                product architecture and backend engineering to Android
                development, release preparation, and future improvements.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#timeline"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Explore roadmap
                  <ArrowRight size={16} />
                </a>

                <Link
                  href="/project"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
                >
                  Project overview
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Roadmap summary */}
            <div className="mx-auto w-full max-w-md lg:ml-auto">
              <div className="rounded-2xl border border-border bg-[#faf9ff] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.17em] text-foreground-muted">
                    Project progress
                  </span>
                  <span className="flex items-center gap-2 text-xs font-semibold text-brand">
                    <span className="h-2 w-2 rounded-full bg-brand" />
                    Active development
                  </span>
                </div>

                <div className="mt-8">
                  <p className="text-4xl font-semibold tracking-tight">
                    {completedCount + currentCount}
                    <span className="text-foreground-muted">
                      /{stages.length}
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-foreground-secondary">
                    Development stages completed or underway
                  </p>
                </div>

                <div className="mt-7 flex h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="bg-emerald-600"
                    style={{
                      width: `${(completedCount / stages.length) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-brand"
                    style={{
                      width: `${(currentCount / stages.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="mt-7 space-y-4">
                  {[
                    {
                      label: "Completed",
                      count: completedCount,
                      color: "bg-emerald-600",
                    },
                    {
                      label: "In progress",
                      count: currentCount,
                      color: "bg-brand",
                    },
                    {
                      label: "Planned",
                      count: plannedCount,
                      color: "bg-slate-300",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between"
                    >
                      <span className="flex items-center gap-3 text-sm text-foreground-secondary">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${item.color}`}
                        />
                        {item.label}
                      </span>
                      <span className="text-sm font-semibold tabular-nums">
                        {item.count}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-7 border-t border-border pt-5 text-xs leading-6 text-foreground-muted">
                  Progress represents the development stages described on this
                  page, not a percentage of all possible product work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Status overview */}
      <section className="container mx-auto px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-4 rounded-xl border border-border p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <Check size={20} />
            </div>
            <div>
              <p className="text-2xl font-semibold tabular-nums">
                {completedCount}
              </p>
              <p className="mt-1 text-xs text-foreground-secondary">
                Completed stages
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f2edff] text-brand">
              <Clock3 size={20} />
            </div>
            <div>
              <p className="text-2xl font-semibold tabular-nums">
                {currentCount}
              </p>
              <p className="mt-1 text-xs text-foreground-secondary">
                Current stage
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Circle size={19} />
            </div>
            <div>
              <p className="text-2xl font-semibold tabular-nums">
                {plannedCount}
              </p>
              <p className="mt-1 text-xs text-foreground-secondary">
                Planned stages
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Development journey
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              From foundation to future.
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
              Seven stages that describe the product's development journey and
              its next priorities.
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-4xl">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute bottom-8 left-[19px] top-8 w-px bg-border sm:left-[25px]" />

              <div className="space-y-6 sm:space-y-8">
                {stages.map((stage) => {
                  const Icon = stage.icon;
                  const config = statusConfig[stage.status];

                  return (
                    <article
                      key={stage.number}
                      className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4 sm:grid-cols-[52px_minmax(0,1fr)] sm:gap-6"
                    >
                      {/* Timeline marker */}
                      <div className="relative z-10 flex justify-center">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full border-[4px] border-[#faf9fc] text-white sm:h-[52px] sm:w-[52px] ${config.marker}`}
                        >
                          {stage.status === "completed" ? (
                            <Check size={17} strokeWidth={3} />
                          ) : (
                            <span className="text-xs font-bold">
                              {stage.number}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Stage card */}
                      <div
                        className={`min-w-0 rounded-xl border bg-white p-5 sm:p-7 ${
                          stage.status === "current"
                            ? "border-brand/35 shadow-[0_5px_25px_rgba(91,55,190,0.06)]"
                            : "border-border"
                        }`}
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex min-w-0 items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                              <Icon size={19} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-foreground-muted">
                                Stage {stage.number} · {stage.subtitle}
                              </p>
                              <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                                {stage.title}
                              </h3>
                            </div>
                          </div>

                          <div className="shrink-0 sm:pt-1">
                            <StatusBadge status={stage.status} />
                          </div>
                        </div>

                        <p className="mt-5 text-sm leading-7 text-foreground-secondary">
                          {stage.description}
                        </p>

                        <div className="mt-6 border-t border-border pt-5">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground-muted">
                            Key deliverables
                          </p>

                          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {stage.deliverables.map((deliverable) => (
                              <li
                                key={deliverable}
                                className="flex items-start gap-2.5 text-xs leading-6 text-foreground-secondary"
                              >
                                <Check
                                  size={14}
                                  className={`mt-1 shrink-0 ${
                                    stage.status === "completed"
                                      ? "text-emerald-600"
                                      : stage.status === "current"
                                        ? "text-brand"
                                        : "text-foreground-muted"
                                  }`}
                                />
                                <span>{deliverable}</span>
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

      {/* Future priorities */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Looking ahead
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Where MyLife goes next.
            </h2>
            <p className="mt-5 text-sm leading-7 text-foreground-secondary">
              The next phase focuses on improving reliability, strengthening
              infrastructure, and expanding the application experience.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {futurePriorities.map((item, index) => (
              <div
                key={item.title}
                className="grid gap-3 py-6 sm:grid-cols-[42px_1fr]"
              >
                <span className="text-sm font-semibold text-brand">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-foreground-secondary">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-border bg-[#faf9ff]">
        <div className="container mx-auto px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Follow the project
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            A product built through continuous improvement.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-foreground-secondary">
            Explore the project, understand its technical foundation, and follow
            the changes as MyLife evolves.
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
              href="/changelog"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
            >
              View changelog
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
