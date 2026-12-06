import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Smartphone,
  Code2,
  Database,
  Cloud,
  ShieldCheck,
  Server,
  Layers3,
  Mail,
  Workflow,
  Terminal,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Technology Stack | MyLife",
  description:
    "Explore the technology stack behind MyLife, including Kotlin, Jetpack Compose, Material 3, Node.js, Express, MongoDB, authentication, and cloud deployment.",
  alternates: {
    canonical: "/technology",
  },
  openGraph: {
    title: "Technology Stack | MyLife",
    description:
      "Discover the technologies and engineering foundations powering the MyLife personal assistant application.",
    type: "website",
  },
};

const technologyGroups = [
  {
    number: "01",
    category: "Android development",
    title: "A modern native Android experience.",
    description:
      "The MyLife mobile application is built natively for Android, with a declarative UI architecture and Kotlin-based application development.",
    icon: Smartphone,
    technologies: [
      {
        name: "Kotlin",
        description: "Primary Android application language",
      },
      {
        name: "Jetpack Compose",
        description: "Declarative UI development",
      },
      {
        name: "Material 3 Expressive",
        description: "Visual design system and components",
      },
    ],
  },
  {
    number: "02",
    category: "Backend development",
    title: "A structured API and application layer.",
    description:
      "The backend provides the application services that power authentication, personal data management, validation, and communication with the database.",
    icon: Server,
    technologies: [
      {
        name: "Node.js",
        description: "JavaScript runtime",
      },
      {
        name: "Express.js",
        description: "Backend framework and API routing",
      },
      {
        name: "JavaScript",
        description: "Backend application language",
      },
    ],
  },
  {
    number: "03",
    category: "Database",
    title: "Flexible document-oriented data storage.",
    description:
      "MongoDB provides the persistence layer for application data, while MongoDB Atlas offers managed cloud database hosting.",
    icon: Database,
    technologies: [
      {
        name: "MongoDB",
        description: "NoSQL document database",
      },
      {
        name: "MongoDB Atlas",
        description: "Managed cloud database service",
      },
    ],
  },
  {
    number: "04",
    category: "Authentication & security",
    title: "Account access with email verification.",
    description:
      "MyLife uses an email and password authentication flow, supported by email OTP verification and token-based API authentication.",
    icon: ShieldCheck,
    technologies: [
      {
        name: "JWT",
        description: "Access and refresh token authentication",
      },
      {
        name: "Nodemailer",
        description: "Email delivery for verification codes",
      },
      {
        name: "Zod",
        description: "Environment and data validation",
      },
    ],
  },
  {
    number: "05",
    category: "Cloud & deployment",
    title: "Backend services hosted in the cloud.",
    description:
      "The backend is deployed using Vercel, with MongoDB Atlas hosting the application's cloud database.",
    icon: Cloud,
    technologies: [
      {
        name: "Vercel",
        description: "Backend deployment and hosting",
      },
      {
        name: "MongoDB Atlas",
        description: "Cloud database infrastructure",
      },
    ],
  },
  {
    number: "06",
    category: "Development tools",
    title: "Tools for building and maintaining the project.",
    description:
      "Development tools support source control, API testing, local development, debugging, and project maintenance.",
    icon: Terminal,
    technologies: [
      {
        name: "Git",
        description: "Version control",
      },
      {
        name: "GitHub",
        description: "Source code management",
      },
      {
        name: "Postman",
        description: "API testing and development",
      },
    ],
  },
];

const engineeringPrinciples = [
  {
    title: "Separation of concerns",
    description:
      "The mobile interface, backend business logic, authentication, and database responsibilities are organised into distinct layers.",
  },
  {
    title: "Modular backend",
    description:
      "Application features are organised into modules, helping keep code maintainable and supporting future development.",
  },
  {
    title: "Authenticated access",
    description:
      "Protected API operations use authentication and user-specific access to support multiple individual accounts.",
  },
  {
    title: "Cloud-connected data",
    description:
      "The application communicates with backend services that connect to a managed cloud database.",
  },
];

const flowSteps = [
  {
    number: "01",
    title: "Android application",
    subtitle: "Kotlin + Jetpack Compose",
    icon: Smartphone,
  },
  {
    number: "02",
    title: "REST API",
    subtitle: "Node.js + Express",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Data layer",
    subtitle: "MongoDB",
    icon: Database,
  },
];

export default function TechnologyPage() {
  return (
    <main className="overflow-hidden bg-white text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  Technology
                </span>
              </div>

              <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                The technology behind{" "}
                <span className="text-brand">MyLife.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                A native Android application, a modular JavaScript backend, and
                a cloud-connected database — brought together through a modern
                application architecture.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/architecture"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Explore architecture
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/project"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
                >
                  About the project
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Stack overview */}
            <div className="mx-auto w-full max-w-md lg:ml-auto">
              <div className="rounded-2xl border border-border bg-[#faf9ff] p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                    Core technology
                  </span>
                  <Layers3 size={18} className="text-brand" />
                </div>

                <div className="mt-8 space-y-3">
                  {[
                    {
                      name: "Android",
                      stack: "Kotlin · Jetpack Compose",
                      icon: Smartphone,
                    },
                    {
                      name: "Backend",
                      stack: "Node.js · Express.js",
                      icon: Code2,
                    },
                    {
                      name: "Database",
                      stack: "MongoDB · Atlas",
                      icon: Database,
                    },
                    {
                      name: "Deployment",
                      stack: "Vercel · Cloud",
                      icon: Cloud,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-4 rounded-xl border border-border bg-white p-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                          <Icon size={19} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{item.name}</p>
                          <p className="mt-1 text-xs text-foreground-secondary">
                            {item.stack}
                          </p>
                        </div>
                        <CheckCircle2
                          size={17}
                          className="ml-auto text-brand"
                        />
                      </div>
                    );
                  })}
                </div>

                <p className="mt-6 text-xs leading-6 text-foreground-muted">
                  The core technology choices used in the MyLife application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              01 / Technology philosophy
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Choosing technology for the product.
            </h2>
          </div>

          <div className="max-w-3xl space-y-5 text-base leading-8 text-foreground-secondary">
            <p>
              MyLife is designed as a native Android application supported by an
              independent backend and a cloud database. Each part has a clear
              responsibility within the overall system.
            </p>
            <p>
              Kotlin and Jetpack Compose provide the Android development
              foundation. Node.js and Express.js handle backend operations,
              while MongoDB stores the application's data.
            </p>
            <p>
              The intention is to keep the technology stack understandable,
              maintainable, and flexible enough to support the product as it
              grows.
            </p>
          </div>
        </div>
      </section>

      {/* Technology categories */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              02 / Technology stack
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              The tools powering each layer.
            </h2>
            <p className="mt-4 leading-7 text-foreground-secondary">
              A closer look at the technologies used throughout the MyLife
              development stack.
            </p>
          </div>

          <div className="mt-12 space-y-5">
            {technologyGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article
                  key={group.number}
                  className="grid gap-7 rounded-xl border border-border bg-white p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-brand">
                        {group.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                        {group.category}
                      </span>
                    </div>

                    <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <Icon size={21} />
                    </div>

                    <h3 className="mt-5 max-w-sm text-xl font-semibold leading-snug tracking-tight">
                      {group.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-foreground-secondary">
                      {group.description}
                    </p>
                  </div>

                  <div className="grid content-start gap-3 sm:grid-cols-2">
                    {group.technologies.map((technology) => (
                      <div
                        key={technology.name}
                        className="rounded-lg border border-border bg-[#fafafa] p-4"
                      >
                        <p className="text-sm font-semibold">
                          {technology.name}
                        </p>
                        <p className="mt-2 text-xs leading-6 text-foreground-muted">
                          {technology.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* System flow */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            03 / Application flow
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            How the main technologies work together.
          </h2>
          <p className="mt-4 leading-7 text-foreground-secondary">
            The Android application communicates with backend APIs. The backend
            processes requests and interacts with MongoDB to persist and
            retrieve application data.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {flowSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <article className="h-full rounded-xl border border-border p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-brand">
                      {step.number}
                    </span>
                    <Icon size={22} className="text-brand" />
                  </div>
                  <h3 className="mt-8 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-foreground-secondary">
                    {step.subtitle}
                  </p>
                </article>

                {index < flowSteps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-brand md:block">
                    <ArrowRight size={20} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-lg border border-border bg-[#faf9ff] px-5 py-4 text-sm leading-7 text-foreground-secondary">
          <span className="font-semibold text-foreground">Note:</span> This is a
          simplified view of the main request and data flow. Authentication,
          validation, and other backend services operate as part of the
          application layer.
        </div>
      </section>

      {/* Engineering practices */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                04 / Engineering practices
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                A maintainable foundation.
              </h2>
              <p className="mt-4 text-sm leading-7 text-foreground-secondary">
                Technology choices are only one part of building a reliable
                application. How the code is structured matters too.
              </p>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {engineeringPrinciples.map((item, index) => (
                <div
                  key={item.title}
                  className="grid gap-3 py-7 sm:grid-cols-[45px_1fr]"
                >
                  <span className="text-sm font-semibold text-brand">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{item.title}</h3>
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

      {/* Closing links */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-5 md:grid-cols-2">
          <Link
            href="/architecture"
            className="group rounded-xl border border-border p-7 transition hover:border-brand/40 sm:p-9"
          >
            <div className="flex items-center justify-between">
              <Layers3 size={22} className="text-brand" />
              <ArrowUpRight
                size={18}
                className="text-foreground-muted transition group-hover:text-brand"
              />
            </div>
            <h2 className="mt-8 text-xl font-semibold">
              Explore the architecture
            </h2>
            <p className="mt-3 text-sm leading-7 text-foreground-secondary">
              Understand how the Android app, backend services, database, and
              supporting components fit together.
            </p>
          </Link>

          <Link
            href="/project"
            className="group rounded-xl border border-border p-7 transition hover:border-brand/40 sm:p-9"
          >
            <div className="flex items-center justify-between">
              <Code2 size={22} className="text-brand" />
              <ArrowUpRight
                size={18}
                className="text-foreground-muted transition group-hover:text-brand"
              />
            </div>
            <h2 className="mt-8 text-xl font-semibold">Discover the project</h2>
            <p className="mt-3 text-sm leading-7 text-foreground-secondary">
              Explore the vision, core modules, and product principles behind
              MyLife.
            </p>
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-[#faf9ff]">
        <div className="container mx-auto px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            MyLife engineering
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Thoughtful technology. One connected experience.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-foreground-secondary">
            Discover how the system is structured and how its different
            components work together.
          </p>
          <Link
            href="/architecture"
            className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            View system architecture
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
