import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Layers3,
  Mail,
  Globe,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Developer | Satinder Singh Sall",
  description:
    "Meet Satinder Singh Sall — full-stack engineer building modern web applications, mobile products, scalable backend systems, and thoughtful digital experiences.",
  alternates: {
    canonical: "/developer",
  },
  openGraph: {
    title: "Satinder Singh Sall | Developer",
    description:
      "Full-stack engineer focused on scalable applications, modern interfaces, and meaningful digital products.",
    type: "profile",
  },
};

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/SatinderSinghSall",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/satinder-singh-sall-b62049204/",
    icon: Globe,
  },
  {
    label: "Portfolio",
    href: "https://satinder-portfolio.vercel.app",
    icon: Globe,
  },
  {
    label: "Email",
    href: "mailto:satindersinghsall111@gmail.com",
    icon: Mail,
  },
];

const technologies = [
  {
    category: "Frontend",
    description: "Interfaces and web experiences",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native"],
  },
  {
    category: "Backend",
    description: "Application logic and APIs",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    category: "Databases",
    description: "Data modelling and persistence",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Firebase", "Supabase"],
  },
  {
    category: "Tools & Cloud",
    description: "Development and deployment",
    items: ["Git", "GitHub", "Docker", "GitHub Actions", "Vercel", "Render"],
  },
  {
    category: "Programming",
    description: "Languages and problem solving",
    items: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Java",
      "Kotlin",
      "C++",
      "C#",
    ],
  },
  {
    category: "Exploring",
    description: "Areas of continued learning",
    items: ["AI / ML", "Computer Vision", "Game Development", "Cloud Systems"],
  },
];

const projects = [
  {
    number: "01",
    name: "FinTrack",
    category: "Mobile Application",
    description:
      "A personal finance application for managing expenses, income, budgets, savings goals, and financial insights.",
    stack: "React Native · Expo · TypeScript · Node.js · MongoDB",
    status: "Published project",
    href: "https://fintrack-app-satinder.vercel.app",
    linkLabel: "Explore project",
  },
  {
    number: "02",
    name: "Satinder Portfolio",
    category: "Full-Stack Platform",
    description:
      "A personal portfolio platform with project management, blog publishing, contact management, and an administration system.",
    stack: "React · Vite · Tailwind CSS · Node.js · Express · MongoDB",
    status: "Live website",
    href: "https://satinder-portfolio.vercel.app",
    linkLabel: "Visit portfolio",
  },
  {
    number: "03",
    name: "SatinderGPT",
    category: "AI Assistant Platform",
    description:
      "An AI-powered assistant platform combining a responsive frontend with backend services and modern application architecture.",
    stack: "React · Node.js · Express · MongoDB",
    status: "Project website",
    href: "https://satinder-gpt.vercel.app",
    linkLabel: "Explore platform",
  },
  {
    number: "04",
    name: "Satinder Poetry",
    category: "Creative Web Platform",
    description:
      "A literary platform bringing together poetry, stories, essays, and creative writing through a dedicated web experience.",
    stack: "MERN Stack",
    status: "Live website",
    href: "https://satinderpoetry.com",
    linkLabel: "Visit website",
  },
];

const principles = [
  {
    number: "01",
    title: "Build with purpose",
    description:
      "Every feature should solve a real problem and make the product more useful.",
  },
  {
    number: "02",
    title: "Think beyond the interface",
    description:
      "Good engineering considers architecture, data, security, performance, and maintainability.",
  },
  {
    number: "03",
    title: "Keep improving",
    description:
      "Technology evolves constantly. Learning, experimenting, and refining are part of the work.",
  },
];

export default function DeveloperPage() {
  return (
    <main className="overflow-hidden bg-white text-foreground">
      {/* Hero */}
      <section className="relative border-b border-border">
        <div className="container mx-auto px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
                  The developer behind MyLife
                </span>
              </div>

              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-[4.5rem]">
                Building digital products with{" "}
                <span className="text-brand">engineering</span> and purpose.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                I&apos;m Satinder Singh Sall, a full-stack engineer interested
                in building modern web and mobile applications, reliable backend
                systems, and digital experiences that solve practical problems.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://satinder-portfolio.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Explore my work
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="mailto:satindersinghsall111@gmail.com"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand"
                >
                  Get in touch
                  <ArrowRight size={16} />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    aria-label={label}
                    className="inline-flex items-center gap-2 text-sm text-foreground-secondary transition hover:text-brand"
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Editorial identity panel */}
            <div className="mx-auto w-full max-w-md lg:ml-auto">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-[#faf9ff] p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-muted">
                    Developer profile
                  </span>
                  <span className="h-2 w-2 rounded-full bg-brand" />
                </div>

                <div className="my-12 flex justify-center">
                  <div className="flex h-40 w-40 items-center justify-center rounded-full border border-brand/20 bg-white shadow-[0_12px_50px_rgba(91,55,190,0.10)]">
                    <span className="text-5xl font-semibold tracking-[-0.08em] text-brand">
                      SS
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Satinder Singh Sall
                  </h2>
                  <p className="mt-2 text-sm text-foreground-secondary">
                    Full-Stack Engineer · Web & Mobile Developer
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-border bg-white p-4">
                      <Code2 className="mb-3 text-brand" size={19} />
                      <p className="text-sm font-semibold">Engineering</p>
                      <p className="mt-1 text-xs text-foreground-muted">
                        Full-stack systems
                      </p>
                    </div>
                    <div className="rounded-lg border border-border bg-white p-4">
                      <Layers3 className="mb-3 text-brand" size={19} />
                      <p className="text-sm font-semibold">Product</p>
                      <p className="mt-1 text-xs text-foreground-muted">
                        Web & mobile apps
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-foreground-muted">
                Engineering, learning, and building.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              01 / About me
            </p>
            <h2 className="mt-5 max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              An engineer with a product mindset.
            </h2>
          </div>

          <div className="max-w-3xl space-y-6 text-base leading-8 text-foreground-secondary">
            <p>
              I enjoy working across the complete lifecycle of an application —
              from understanding an idea and designing its architecture to
              developing the interface, building APIs, managing data, and
              deploying the finished product.
            </p>
            <p>
              My work spans full-stack web development, mobile application
              development, backend engineering, and experiments with AI and
              emerging technologies. I care about the details that make software
              dependable: clear architecture, thoughtful user experiences,
              security, and performance.
            </p>
            <p>
              I am currently pursuing an MCA at KIIT University and continue to
              develop my engineering skills through hands-on projects, technical
              exploration, and practical problem solving.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              02 / Experience & education
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Learning through real-world engineering.
            </h2>
            <p className="mt-4 leading-7 text-foreground-secondary">
              A combination of academic learning, professional exposure, and
              independent product development.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-border bg-white p-7 sm:p-9">
              <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <BriefcaseBusiness size={21} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                Professional experience
              </p>
              <h3 className="mt-3 text-xl font-semibold">
                Full-Stack Engineering Internship
              </h3>
              <p className="mt-2 text-sm font-medium text-brand">VEHO Study</p>
              <p className="mt-5 text-sm leading-7 text-foreground-secondary">
                Hands-on experience working across frontend development, backend
                systems, databases, authentication, and real-world application
                workflows.
              </p>
            </article>

            <article className="rounded-xl border border-border bg-white p-7 sm:p-9">
              <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <GraduationCap size={21} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                Education
              </p>
              <h3 className="mt-3 text-xl font-semibold">
                Master of Computer Applications
              </h3>
              <p className="mt-2 text-sm font-medium text-brand">
                KIIT University
              </p>
              <p className="mt-5 text-sm leading-7 text-foreground-secondary">
                Continuing academic development in computer applications
                alongside practical software engineering and independent product
                building.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              03 / Selected work
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Projects built with curiosity and care.
            </h2>
            <p className="mt-4 leading-7 text-foreground-secondary">
              A selection of applications and platforms across mobile,
              full-stack engineering, AI, and creative technology.
            </p>
          </div>

          <a
            href="https://github.com/SatinderSinghSall"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            View GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group grid gap-5 py-8 transition sm:grid-cols-[70px_1fr_auto] sm:items-center sm:gap-8"
            >
              <span className="text-sm font-medium tabular-nums text-foreground-muted">
                {project.number}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {project.name}
                  </h3>
                  <span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-foreground-secondary">
                    {project.status}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  {project.category}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground-secondary">
                  {project.description}
                </p>
                <p className="mt-3 text-xs leading-6 text-foreground-muted">
                  {project.stack}
                </p>
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-foreground transition group-hover:text-brand"
              >
                {project.linkLabel}
                <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-brand/15 bg-[#faf9ff] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            Currently building
          </p>
          <h3 className="mt-3 text-xl font-semibold">MyLife</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-foreground-secondary">
            An all-in-one personal assistant application bringing tasks,
            reminders, finance, goals, habits, notes, journal entries,
            documents, and calendar events into one connected experience.
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-foreground-muted">
            <Sparkles size={14} className="text-brand" />
            Android · Kotlin · Jetpack Compose · Node.js · MongoDB
          </span>
        </div>
      </section>

      {/* Technology */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              04 / Technical toolkit
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Technology is a tool. Engineering is the craft.
            </h2>
            <p className="mt-4 leading-7 text-foreground-secondary">
              Technologies I work with and areas I continue to explore.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map((group) => (
              <article
                key={group.category}
                className="rounded-xl border border-border bg-white p-6 transition hover:border-brand/30"
              >
                <h3 className="text-base font-semibold">{group.category}</h3>
                <p className="mt-1 text-xs text-foreground-muted">
                  {group.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-[#fafafa] px-2.5 py-1.5 text-xs font-medium text-foreground-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              05 / Working philosophy
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              What guides the way I build.
            </h2>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {principles.map((principle) => (
              <div
                key={principle.number}
                className="grid gap-3 py-7 sm:grid-cols-[55px_1fr]"
              >
                <span className="text-sm font-medium text-brand">
                  {principle.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{principle.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-foreground-secondary">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect */}
      <section className="border-t border-border bg-[#faf9ff]">
        <div className="container mx-auto px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Let&apos;s connect
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Have an idea worth building?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-foreground-secondary">
            I&apos;m always interested in meaningful projects, engineering
            conversations, and opportunities to create useful digital products.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:satindersinghsall111@gmail.com"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </a>
            <Link
              href="/project"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
            >
              Discover MyLife
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
