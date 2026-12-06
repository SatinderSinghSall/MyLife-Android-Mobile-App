import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Smartphone,
  Server,
  Database,
  Cloud,
  ShieldCheck,
  Mail,
  Layers3,
  Code2,
  Workflow,
  LockKeyhole,
  HardDrive,
  GitBranch,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "System Architecture | MyLife",
  description:
    "Explore the system architecture of MyLife, including its Kotlin Android application, Node.js and Express backend, MongoDB database, authentication, and cloud deployment.",
  alternates: {
    canonical: "/architecture",
  },
  openGraph: {
    title: "MyLife System Architecture",
    description:
      "Understand how the MyLife Android application, backend services, authentication, and database work together.",
    type: "website",
  },
};

const architectureLayers = [
  {
    number: "01",
    title: "Presentation layer",
    subtitle: "Android application",
    description:
      "The user-facing mobile application where people interact with MyLife's personal productivity modules.",
    technologies: ["Kotlin", "Jetpack Compose", "Material 3 Expressive"],
    icon: Smartphone,
  },
  {
    number: "02",
    title: "Application layer",
    subtitle: "Backend API services",
    description:
      "Receives API requests, applies business rules, validates data, handles authentication, and coordinates application operations.",
    technologies: ["Node.js", "Express.js", "JavaScript"],
    icon: Server,
  },
  {
    number: "03",
    title: "Persistence layer",
    subtitle: "Database",
    description:
      "Stores user accounts and application data for the different MyLife modules.",
    technologies: ["MongoDB", "MongoDB Atlas"],
    icon: Database,
  },
];

const backendModules = [
  {
    name: "Authentication",
    description: "Registration, login, OTP verification, and token management.",
  },
  {
    name: "Users",
    description: "User profiles, preferences, and account-related operations.",
  },
  {
    name: "Tasks & Reminders",
    description: "Personal tasks, reminder scheduling, and reminder records.",
  },
  {
    name: "Events & Calendar",
    description: "Calendar events and date-based personal planning.",
  },
  {
    name: "Transactions",
    description: "Income, expenses, categories, and financial analytics.",
  },
  {
    name: "Goals & Habits",
    description: "Personal goals, habit records, and progress tracking.",
  },
  {
    name: "Notes & Journal",
    description: "Personal notes and journal entries.",
  },
  {
    name: "Documents",
    description: "Document metadata and document management operations.",
  },
  {
    name: "Notifications & Devices",
    description: "In-app notification records and device management.",
  },
  {
    name: "Dashboard",
    description: "Aggregated information from the user's application modules.",
  },
];

const securityFeatures = [
  {
    icon: LockKeyhole,
    title: "Email and password authentication",
    description:
      "Users authenticate using their registered email address and password.",
  },
  {
    icon: Mail,
    title: "Email OTP verification",
    description:
      "Nodemailer supports delivery of email verification codes during the authentication flow.",
  },
  {
    icon: ShieldCheck,
    title: "JWT-based access",
    description:
      "Access and refresh tokens support authenticated communication with protected backend endpoints.",
  },
  {
    icon: Database,
    title: "User-specific data",
    description:
      "Application operations are designed around individual user accounts and authenticated access.",
  },
];

const dataFlow = [
  {
    number: "01",
    title: "User action",
    description: "The user interacts with a screen in the Android application.",
    icon: Smartphone,
  },
  {
    number: "02",
    title: "API request",
    description: "The Android app sends a request to the backend API.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Backend processing",
    description:
      "Express routes, middleware, and services process the request.",
    icon: Server,
  },
  {
    number: "04",
    title: "Database operation",
    description: "The backend reads or updates the relevant MongoDB records.",
    icon: Database,
  },
  {
    number: "05",
    title: "API response",
    description: "The backend returns the result to the Android application.",
    icon: CheckCircle2,
  },
];

function ArchitectureCard({
  icon: Icon,
  title,
  subtitle,
  description,
  technologies,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
}) {
  return (
    <article className="rounded-xl border border-border bg-white p-5 shadow-sm sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <Icon size={21} />
        </div>
        <span className="rounded-full border border-border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground-muted">
          {title}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-semibold tracking-tight">{subtitle}</h3>

      <p className="mt-3 text-sm leading-7 text-foreground-secondary">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-md border border-border bg-[#fafafa] px-2.5 py-1.5 text-xs font-medium text-foreground-secondary"
          >
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function ArchitecturePage() {
  return (
    <main className="overflow-hidden bg-white text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                System architecture
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Inside the architecture of{" "}
              <span className="text-brand">MyLife.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
              A look at how the Android application, backend services,
              authentication, and database come together to power one connected
              personal assistant.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/technology"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Explore technology
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/project"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
              >
                Project overview
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main architecture diagram */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            01 / High-level architecture
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Three core layers. One connected system.
          </h2>
          <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
            The application follows a layered architecture that separates the
            user experience, backend processing, and data persistence.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-2xl border border-brand/20 bg-[#faf9ff] p-4 sm:p-7">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                Client layer
              </span>
              <span className="text-xs text-foreground-muted">
                User interface
              </span>
            </div>

            <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-white p-5 text-center sm:flex-row sm:gap-5 sm:p-6 sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Smartphone size={25} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">MyLife Android Application</h3>
                <p className="mt-1 text-xs leading-6 text-foreground-secondary">
                  Kotlin · Jetpack Compose · Material 3 Expressive
                </p>
              </div>
              <span className="rounded-full bg-[#f2edff] px-3 py-1 text-[10px] font-semibold text-brand">
                Android
              </span>
            </div>

            <div className="flex flex-col items-center py-4">
              <div className="h-6 w-px bg-brand/40" />
              <span className="rounded-full border border-brand/20 bg-white px-4 py-1.5 text-[11px] font-medium text-brand">
                HTTPS · REST API · JSON
              </span>
              <div className="h-6 w-px bg-brand/40" />
              <ArrowDown size={18} className="text-brand" />
            </div>

            <div className="rounded-xl border border-brand/20 bg-white p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Application layer
                </span>
                <span className="text-xs text-foreground-muted">
                  Backend services
                </span>
              </div>

              <div className="flex flex-col items-center gap-3 rounded-lg bg-[#faf9ff] p-5 text-center sm:flex-row sm:gap-5 sm:text-left">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Server size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">Node.js + Express API</h3>
                  <p className="mt-1 text-xs leading-6 text-foreground-secondary">
                    Routes · Middleware · Controllers · Services
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  "Authentication",
                  "Validation",
                  "Business logic",
                  "API responses",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-md border border-border bg-white px-2 py-3 text-center text-[11px] font-medium text-foreground-secondary"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center py-4">
              <div className="h-6 w-px bg-brand/40" />
              <span className="rounded-full border border-brand/20 bg-white px-4 py-1.5 text-[11px] font-medium text-brand">
                Database queries
              </span>
              <div className="h-6 w-px bg-brand/40" />
              <ArrowDown size={18} className="text-brand" />
            </div>

            <div className="rounded-xl border border-border bg-white p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Data layer
                </span>
                <span className="text-xs text-foreground-muted">
                  Persistence
                </span>
              </div>

              <div className="flex flex-col items-center gap-3 rounded-lg bg-[#f6fbf8] p-5 text-center sm:flex-row sm:gap-5 sm:text-left">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Database size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">MongoDB Atlas</h3>
                  <p className="mt-1 text-xs leading-6 text-foreground-secondary">
                    Cloud-hosted application database
                  </p>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
                  Database
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-xs leading-6 text-foreground-muted">
            Simplified logical architecture. This is a conceptual system view,
            not a network topology or deployment diagram.
          </p>
        </div>
      </section>

      {/* Architecture layers */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              02 / Architecture layers
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              What each layer is responsible for.
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
              Each layer has a defined role, making the system easier to
              maintain, test, and extend.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {architectureLayers.map((layer) => (
              <ArchitectureCard
                key={layer.number}
                icon={layer.icon}
                title={layer.title}
                subtitle={layer.subtitle}
                description={layer.description}
                technologies={layer.technologies}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Backend modules */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              03 / Backend structure
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              A modular backend for personal management.
            </h2>
            <p className="mt-5 text-sm leading-7 text-foreground-secondary">
              The backend organises application functionality into separate
              modules. Each module handles a particular area of the MyLife
              experience while sharing common infrastructure.
            </p>

            <div className="mt-8 rounded-xl border border-border bg-[#faf9ff] p-5">
              <div className="flex items-center gap-3">
                <Layers3 size={20} className="text-brand" />
                <h3 className="text-sm font-semibold">Shared infrastructure</h3>
              </div>
              <p className="mt-3 text-xs leading-6 text-foreground-secondary">
                Configuration, database connection, authentication middleware,
                validation, error handling, and logging support the individual
                modules.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {backendModules.map((module, index) => (
              <article
                key={module.name}
                className="rounded-lg border border-border p-5 transition hover:border-brand/30"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-sm font-semibold">{module.name}</h3>
                </div>
                <p className="mt-3 text-xs leading-6 text-foreground-secondary">
                  {module.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Request data flow */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              04 / Request and data flow
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              From a user action to a database response.
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
              A simplified example of how a request moves through the MyLife
              application.
            </p>
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-5">
            {dataFlow.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative">
                  <article className="h-full rounded-xl border border-border bg-white p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-brand">
                        {step.number}
                      </span>
                      <Icon size={19} className="text-brand" />
                    </div>
                    <h3 className="mt-6 text-sm font-semibold">{step.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-foreground-secondary">
                      {step.description}
                    </p>
                  </article>

                  {index < dataFlow.length - 1 && (
                    <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-brand md:block">
                      <ArrowRight size={17} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-lg border border-border bg-white p-4">
            <Workflow size={18} className="mt-0.5 shrink-0 text-brand" />
            <p className="text-xs leading-6 text-foreground-secondary">
              Responses travel back through the API to the Android application,
              where the interface updates to reflect the result. Actual
              operations can include additional authentication, validation, and
              error-handling steps.
            </p>
          </div>
        </div>
      </section>

      {/* Authentication */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            05 / Authentication architecture
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Account access and verification.
          </h2>
          <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
            MyLife uses an email-based account system with verification and
            token-based authentication.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {securityFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-xl border border-border p-6 sm:p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon size={21} />
                </div>
                <h3 className="mt-5 text-base font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Supporting services */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              06 / Supporting services
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Services that support the application.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-border bg-white p-6">
              <Mail size={22} className="text-brand" />
              <h3 className="mt-5 font-semibold">Email delivery</h3>
              <p className="mt-2 text-sm leading-7 text-foreground-secondary">
                Nodemailer supports transactional email delivery for the OTP
                verification workflow.
              </p>
            </article>

            <article className="rounded-xl border border-border bg-white p-6">
              <Cloud size={22} className="text-brand" />
              <h3 className="mt-5 font-semibold">Cloud hosting</h3>
              <p className="mt-2 text-sm leading-7 text-foreground-secondary">
                Vercel hosts the backend service, while MongoDB Atlas provides
                managed database hosting.
              </p>
            </article>

            <article className="rounded-xl border border-border bg-white p-6">
              <HardDrive size={22} className="text-brand" />
              <h3 className="mt-5 font-semibold">Document management</h3>
              <p className="mt-2 text-sm leading-7 text-foreground-secondary">
                Document management is part of the application. Persistent cloud
                file storage can be integrated as the deployment architecture
                evolves.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Future architecture */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-8 rounded-2xl border border-border p-7 sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <GitBranch size={24} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Future improvements
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              An architecture that can evolve.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-foreground-secondary">
              The current foundation can be extended with additional
              infrastructure as MyLife grows. Planned areas include Firebase
              Cloud Messaging for push notifications, reliable scheduled
              background processing, and dedicated persistent object storage for
              uploaded documents.
            </p>
            <p className="mt-3 text-xs leading-6 text-foreground-muted">
              These are future integration areas, not claims that the
              integrations are currently deployed.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-[#faf9ff]">
        <div className="container mx-auto px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Explore further
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Understand the technology behind the experience.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-foreground-secondary">
            Explore the technologies, project modules, and development direction
            behind MyLife.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/technology"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Technology stack
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/roadmap"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
            >
              Development roadmap
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
