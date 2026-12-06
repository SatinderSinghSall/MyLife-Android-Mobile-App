import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  Cloud,
  Code2,
  FileText,
  Goal,
  Heart,
  LayoutDashboard,
  NotebookPen,
  Repeat,
  Smartphone,
  Wallet,
  Layers3,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About MyLife | A Personal Assistant for Everyday Life",
  description:
    "Learn about MyLife, its vision, Android application, backend architecture, and tools for everyday personal organization.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About MyLife",
    description:
      "Discover the thinking and technology behind the MyLife personal assistant.",
    type: "website",
  },
};

const modules = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    description: "A central overview of your everyday activities.",
  },
  {
    icon: CheckCircle2,
    title: "Tasks",
    description: "Organize responsibilities and follow their progress.",
  },
  {
    icon: Bell,
    title: "Reminders",
    description: "Keep important activities and due items in view.",
  },
  {
    icon: CalendarDays,
    title: "Calendar & Events",
    description: "Manage schedules, events and important dates.",
  },
  {
    icon: Wallet,
    title: "Finance",
    description: "Record income, expenses and financial activity.",
  },
  {
    icon: Goal,
    title: "Goals",
    description: "Set meaningful goals and track your progress.",
  },
  {
    icon: Repeat,
    title: "Habits",
    description: "Build routines and monitor everyday habits.",
  },
  {
    icon: FileText,
    title: "Notes",
    description: "Capture ideas and keep useful information organized.",
  },
  {
    icon: NotebookPen,
    title: "Journal",
    description: "Keep personal entries and reflections together.",
  },
  {
    icon: Heart,
    title: "Documents",
    description: "Manage important personal documents.",
  },
];

const principles = [
  {
    number: "01",
    title: "Connected by design",
    description:
      "Everyday planning, personal information and productivity tools belong in one coherent experience.",
  },
  {
    number: "02",
    title: "Practical functionality",
    description:
      "The focus is on useful tools for real responsibilities, routines and personal activities.",
  },
  {
    number: "03",
    title: "Clarity over complexity",
    description:
      "Interfaces should make information easier to understand and everyday actions easier to manage.",
  },
  {
    number: "04",
    title: "Built to evolve",
    description:
      "A modular application and backend provide a foundation for continued development and improvement.",
  },
];

const platforms = [
  {
    icon: Smartphone,
    number: "01",
    title: "Android application",
    technology: "Kotlin · Jetpack Compose · Material 3",
    description:
      "The main mobile experience for managing tasks, reminders, events, finances, goals, habits, notes, journal entries and documents.",
    href: "/technology",
    link: "Explore the technology",
  },
  {
    icon: Cloud,
    number: "02",
    title: "Backend & APIs",
    technology: "Node.js · Express · MongoDB",
    description:
      "The server-side application that supports authentication, data operations, module workflows, analytics and application services.",
    href: "/architecture",
    link: "Explore the architecture",
  },
  {
    icon: Code2,
    number: "03",
    title: "Product website",
    technology: "Next.js · TypeScript · Tailwind CSS",
    description:
      "The public-facing website for discovering MyLife, exploring features and learning about the project.",
    href: "/project",
    link: "Explore the project",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <main className="overflow-x-clip bg-background">
      {/* HERO */}
      <section className="border-b border-border/70 bg-[#faf9ff]">
        <div className="container mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10 lg:py-28">
          <Reveal>
            <div className="max-w-2xl">
              <Badge className="rounded-full border border-brand/15 bg-white px-4 py-2 text-brand">
                <Heart className="mr-1.5 size-3.5" />
                GET TO KNOW MYLIFE
              </Badge>

              <h1 className="mt-7 text-4xl font-bold leading-[1.12] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl xl:text-[4.5rem]">
                A better way to
                <span className="block text-brand">bring life together.</span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-foreground-secondary sm:text-lg">
                MyLife is an all-in-one personal assistant project designed to
                bring everyday planning, productivity, finances, goals, habits
                and important information into one connected experience.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/features"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "min-h-12 justify-center rounded-full px-7",
                  )}
                >
                  Explore the features
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  href="/project"
                  className={cn(
                    buttonVariants({
                      variant: "outline",
                      size: "lg",
                    }),
                    "min-h-12 justify-center rounded-full bg-white px-7",
                  )}
                >
                  About the project
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-border/70 pt-6 text-sm text-foreground-secondary">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand" />
                  Personal organization
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand" />
                  Connected tools
                </span>
              </div>
            </div>
          </Reveal>

          {/* Product overview panel */}
          <Reveal>
            <div className="mx-auto w-full max-w-[520px]">
              <div className="rounded-[1.75rem] border border-border/70 bg-white p-5 shadow-[0_20px_65px_rgba(40,25,80,0.08)] sm:p-7">
                <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-5">
                  <div>
                    <Eyebrow>THE MYLIFE ECOSYSTEM</Eyebrow>
                    <h2 className="mt-1.5 text-lg font-bold text-foreground">
                      One personal workspace
                    </h2>
                  </div>

                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand text-white">
                    <Layers3 className="size-5" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {modules.slice(0, 8).map((module) => (
                    <div
                      key={module.title}
                      className="flex min-w-0 items-center gap-3 rounded-xl border border-border/70 px-3 py-3 transition-colors hover:border-brand/30 hover:bg-[#faf9ff] sm:px-4"
                    >
                      <module.icon className="size-4 shrink-0 text-brand" />
                      <span className="truncate text-sm font-medium text-foreground">
                        {module.title}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl bg-[#21163f] p-4 text-white">
                  <p className="text-sm font-semibold">
                    A connected product ecosystem
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Android", "Backend", "Website"].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-foreground-muted">
                An overview of the areas brought together by MyLife
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STORY */}
      <section className="section-padding bg-white">
        <div className="container mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-10">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <Eyebrow>THE IDEA BEHIND MYLIFE</Eyebrow>

              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                Everyday life has a lot of moving parts.
              </h2>

              <div className="mt-7 h-1 w-16 rounded-full bg-brand" />

              <p className="mt-6 text-lg font-medium leading-8 text-foreground">
                MyLife brings those parts into one place.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="space-y-6 text-base leading-8 text-foreground-secondary sm:text-lg">
              <p>
                Managing everyday life involves more than one kind of activity.
                There are tasks to complete, events to remember, expenses to
                track, goals to work towards and information worth keeping.
              </p>

              <p>
                MyLife brings these activities together through dedicated
                personal productivity modules. Each module serves a different
                purpose while contributing to a consistent application
                experience.
              </p>

              <p>
                The project is developed as a connected ecosystem: an Android
                application for the user experience, backend services for
                application operations and data, and a website for product
                information.
              </p>

              <div className="border-l-2 border-brand py-2 pl-6">
                <p className="text-xl font-semibold leading-8 tracking-tight text-foreground sm:text-2xl">
                  One place to plan, organize, track and keep important things
                  together.
                </p>
              </div>

              <Link
                href="/project"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                Learn more about the project
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MODULES */}
      <section className="section-padding border-y border-border/70 bg-[#faf9ff]">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="THE PRODUCT"
              title={
                <>
                  Everything has its{" "}
                  <span className="gradient-text">place.</span>
                </>
              }
              description="Ten connected areas of personal organization, each with a dedicated purpose inside the MyLife Android application."
            />
          </Reveal>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {modules.map((module, index) => (
              <Reveal key={module.title} delay={(index % 5) * 0.035}>
                <div className="group flex h-full min-h-[175px] flex-col rounded-2xl border border-border/70 bg-white p-5 transition-all duration-200 hover:border-brand/35 hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <module.icon className="size-5 text-brand" />
                    <span className="text-xs font-medium tabular-nums text-foreground-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-7 text-sm font-bold text-foreground">
                    {module.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-foreground-secondary">
                    {module.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
            >
              Explore all features
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <Reveal>
              <div>
                <Eyebrow>WHAT GUIDES THE PROJECT</Eyebrow>
                <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Thoughtful choices.
                  <span className="block text-brand">Useful experiences.</span>
                </h2>
                <p className="mt-5 max-w-sm text-base leading-7 text-foreground-secondary">
                  The principles behind the way MyLife is designed and
                  developed.
                </p>
              </div>
            </Reveal>

            <div className="divide-y divide-border/80 border-y border-border/80">
              {principles.map((principle, index) => (
                <Reveal key={principle.number} delay={index * 0.04}>
                  <div className="grid gap-3 py-6 sm:grid-cols-[55px_1fr] sm:gap-5 sm:py-7">
                    <span className="text-sm font-semibold tabular-nums text-brand">
                      {principle.number}
                    </span>

                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {principle.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-7 text-foreground-secondary sm:text-base">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="section-padding border-y border-border/70 bg-[#faf9ff]">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="THE TECHNOLOGY"
              title={
                <>
                  Three parts.{" "}
                  <span className="gradient-text">One product.</span>
                </>
              }
              description="MyLife is developed across mobile, server-side and web technologies, with each part serving a distinct role."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {platforms.map((platform, index) => (
              <Reveal key={platform.number} delay={index * 0.06}>
                <Card className="h-full rounded-2xl border-border/70 bg-white shadow-none transition-all duration-200 hover:border-brand/35 hover:shadow-lg hover:shadow-brand/5">
                  <CardContent className="flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <platform.icon className="size-5" />
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-foreground-muted">
                        {platform.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold tracking-tight text-foreground">
                      {platform.title}
                    </h3>

                    <p className="mt-3 text-xs font-semibold leading-6 text-brand">
                      {platform.technology}
                    </p>

                    <p className="mt-4 flex-1 text-sm leading-7 text-foreground-secondary">
                      {platform.description}
                    </p>

                    <Link
                      href={platform.href}
                      className="mt-7 inline-flex items-center gap-2 border-t border-border/70 pt-5 text-sm font-semibold text-foreground transition-colors hover:text-brand"
                    >
                      {platform.link}
                      <ArrowRight className="size-4" />
                    </Link>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl border-t border-border/70 pt-12 sm:pt-16">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div className="max-w-2xl">
                <Eyebrow>DISCOVER MYLIFE</Eyebrow>
                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                  Get to know the product, beyond the overview.
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-foreground-secondary">
                  Explore the features, understand the technology and discover
                  how the different parts of MyLife fit together.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/features"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "min-h-12 justify-center rounded-full px-7",
                  )}
                >
                  Explore features
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  href="/developer"
                  className={cn(
                    buttonVariants({
                      variant: "outline",
                      size: "lg",
                    }),
                    "min-h-12 justify-center rounded-full bg-white px-7",
                  )}
                >
                  Meet the developer
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
