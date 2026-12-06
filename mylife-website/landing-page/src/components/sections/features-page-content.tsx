"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ElementType } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  CheckSquare,
  Cloud,
  Code2,
  FileText,
  FolderOpen,
  Goal,
  HardDrive,
  KeyRound,
  LayoutDashboard,
  Mail,
  MonitorSmartphone,
  NotebookPen,
  Repeat,
  Server,
  ShieldCheck,
  Smartphone,
  Wallet,
  Workflow,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { featurePages } from "@/data/feature-pages";
import { cn } from "@/lib/utils";

const screenshotBase = "/app-images/app-screenshots/app-features-screen";

const phoneScreens = [
  {
    src: `${screenshotBase}/dashboard/dashboard-screen-1.jpg`,
    alt: "MyLife dashboard",
    label: "Your day at a glance",
  },
  {
    src: `${screenshotBase}/tasks/tasks-screen-1.jpg`,
    alt: "MyLife task management",
    label: "Stay on top of tasks",
  },
  {
    src: `${screenshotBase}/calendar/calender-screen-1.jpg`,
    alt: "MyLife calendar",
    label: "Plan your schedule",
  },
  {
    src: `${screenshotBase}/finance/finance-screen-1.jpg`,
    alt: "MyLife finance tracking",
    label: "Understand your finances",
  },
  {
    src: `${screenshotBase}/goals/goal-screen-1.jpg`,
    alt: "MyLife goal tracking",
    label: "Keep moving forward",
  },
  {
    src: `${screenshotBase}/habits/habit-screen-1.jpg`,
    alt: "MyLife habit tracking",
    label: "Build better routines",
  },
  {
    src: `${screenshotBase}/reminders/reminders-screen-1.jpg`,
    alt: "MyLife reminders",
    label: "Remember what matters",
  },
  {
    src: `${screenshotBase}/notes/notes-screen-1.jpg`,
    alt: "MyLife notes",
    label: "Keep ideas organized",
  },
  {
    src: `${screenshotBase}/journal/journal-screen-1.jpg`,
    alt: "MyLife journal",
    label: "Capture your thoughts",
  },
  {
    src: `${screenshotBase}/documents/documents-screen-1.jpg`,
    alt: "MyLife documents",
    label: "Keep documents together",
  },
];

const featureIcons = {
  tasks: CheckSquare,
  reminders: Bell,
  calendar: CalendarDays,
  finance: Wallet,
  goals: Goal,
  habits: Repeat,
  notes: FileText,
  journal: NotebookPen,
  documents: FolderOpen,
  dashboard: LayoutDashboard,
};

const featureDescriptions: Record<string, string> = {
  tasks:
    "Create and organize everyday tasks, manage their status, and keep track of what needs to be completed.",
  reminders:
    "Create reminders for important activities, manage due items, and support recurring reminder workflows.",
  calendar:
    "Keep events and important dates organized with a dedicated calendar experience.",
  finance:
    "Record income and expenses, organize transactions by category, and review financial summaries and analytics.",
  goals:
    "Create meaningful personal goals, manage progress, and keep long-term priorities visible.",
  habits:
    "Create daily habits, maintain routines, and track habit activity over time.",
  notes:
    "Capture useful information, save ideas, and keep personal notes organized.",
  journal:
    "Write personal journal entries and keep reflections together in one private space.",
  documents:
    "Upload, view, organize, and manage personal documents from the app.",
  dashboard:
    "Bring useful personal summaries together, including tasks, events, reminders, finances, goals, and habits.",
};

const androidCapabilities = [
  {
    icon: KeyRound,
    title: "Account authentication",
    description:
      "Email and password registration and login, email OTP verification, password recovery, and token-based sessions.",
  },
  {
    icon: Smartphone,
    title: "Onboarding and navigation",
    description:
      "A guided introduction, startup flow, and structured navigation between the app's main destinations.",
  },
  {
    icon: LayoutDashboard,
    title: "Personal dashboard",
    description:
      "A central view that brings together useful information from the productivity modules.",
  },
  {
    icon: Bell,
    title: "In-app notifications",
    description:
      "Notification history, notification status, and read/unread management.",
  },
  {
    icon: MonitorSmartphone,
    title: "Devices and sessions",
    description: "Manage registered devices and review account sessions.",
  },
  {
    icon: ShieldCheck,
    title: "Profile and settings",
    description:
      "Manage personal profile information and application preferences.",
  },
];

const backendCapabilities = [
  {
    icon: Server,
    title: "Node.js and Express API",
    description:
      "A modular JavaScript backend with application routing, controllers, services, and middleware.",
  },
  {
    icon: Cloud,
    title: "MongoDB data layer",
    description:
      "MongoDB models for users, tasks, reminders, events, transactions, goals, habits, notes, journal entries, documents, and more.",
  },
  {
    icon: Mail,
    title: "Email and OTP services",
    description: "Email transport and verification workflows using Nodemailer.",
  },
  {
    icon: Workflow,
    title: "Productivity APIs",
    description:
      "Dedicated module routes and services for dashboard, habits, notifications, devices, documents, users, and transactions.",
  },
  {
    icon: Wallet,
    title: "Financial analytics",
    description:
      "Transaction analytics for financial summaries, monthly reports, category breakdowns, and trends.",
  },
  {
    icon: HardDrive,
    title: "Document management",
    description:
      "Document upload handling, metadata management, and storage service integration.",
  },
  {
    icon: Zap,
    title: "Reminder scheduling",
    description:
      "A reminder scheduler and recurrence utilities for due and recurring reminder workflows.",
  },
  {
    icon: ShieldCheck,
    title: "Validation and security",
    description:
      "Authentication middleware, request validation, error handling, token services, and environment configuration.",
  },
];

const websiteCapabilities = [
  {
    icon: MonitorSmartphone,
    title: "Responsive product website",
    description:
      "A Next.js website designed to introduce MyLife across desktop, tablet, and mobile screens.",
  },
  {
    icon: BookOpen,
    title: "Feature information pages",
    description:
      "Dedicated pages for tasks, reminders, calendar, finance, goals, habits, notes, journal, documents, and dashboard.",
  },
  {
    icon: Smartphone,
    title: "App screenshots and previews",
    description:
      "A visual showcase of real Android app screens and product experiences.",
  },
  {
    icon: Code2,
    title: "Technology and architecture",
    description:
      "Project information covering the Android app, backend architecture, and website technology.",
  },
  {
    icon: FileText,
    title: "Project and release information",
    description:
      "Project, roadmap, changelog, and developer information pages.",
  },
  {
    icon: Mail,
    title: "Support and feedback",
    description:
      "Website sections for FAQs, contact, help, feedback, and issue reporting.",
  },
  {
    icon: ShieldCheck,
    title: "Trust and legal information",
    description:
      "Privacy, terms, data deletion, disclaimer, and license information.",
  },
  {
    icon: Zap,
    title: "Search and discoverability",
    description:
      "SEO-focused metadata, structured content, sitemap, robots rules, and social sharing metadata.",
  },
];

function CapabilityCard({
  icon: Icon,
  title,
  description,
}: {
  icon: ElementType;
  title: string;
  description: string;
}) {
  return (
    <Card className="h-full rounded-2xl border-border/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5">
      <CardContent className="flex h-full gap-4 p-5 sm:p-6">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
          <Icon className="size-5" />
        </div>

        <div className="min-w-0">
          <h3 className="font-semibold tracking-tight text-foreground">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-foreground-secondary">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function PhoneMockup({
  screen,
  index,
}: {
  screen: (typeof phoneScreens)[number];
  index: number;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[175px] sm:max-w-[190px] lg:max-w-[205px]">
      <div className="rounded-[2.25rem] border-[5px] border-[#292535] bg-[#17141e] p-[5px] shadow-[0_25px_55px_rgba(29,20,57,0.22)]">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[1.8rem] bg-[#f4f0ff]">
          <Image
            key={`${screen.src}-${index}`}
            src={screen.src}
            alt={screen.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 480px) 36vw, (max-width: 1024px) 190px, 205px"
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* Phone speaker / camera */}
      <div className="absolute left-1/2 top-[8px] z-10 h-[15px] w-[65px] -translate-x-1/2 rounded-full bg-[#17141e]" />

      {/* Side buttons */}
      <div className="absolute -right-[7px] top-1/4 h-11 w-1 rounded-r-full bg-[#514b5d]" />
      <div className="absolute -left-[7px] top-1/3 h-9 w-1 rounded-l-full bg-[#514b5d]" />
    </div>
  );
}

export function FeaturesPageContent() {
  const [leftIndex, setLeftIndex] = useState(0);
  const [rightIndex, setRightIndex] = useState(4);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLeftIndex((current) => (current + 1) % phoneScreens.length);
      setRightIndex((current) => (current + 1) % phoneScreens.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="overflow-x-clip bg-background">
      {/* =======================================================
          HERO SECTION
      ======================================================= */}
      <section className="relative isolate overflow-hidden border-b border-border/60 bg-[#faf9ff]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-purple-200/40 blur-[120px]" />
          <div className="absolute -bottom-48 -left-40 size-[500px] rounded-full bg-violet-200/40 blur-[120px]" />
        </div>

        <div className="container mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-10 lg:py-24">
          {/* Hero text */}
          <Reveal>
            <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
              <Badge className="rounded-full border border-brand/15 bg-white px-4 py-2 text-brand">
                <BookOpen className="mr-1 size-3.5" />
                THE MYLIFE ECOSYSTEM
              </Badge>

              <h1 className="mt-7 text-4xl font-bold leading-[1.1] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                Your everyday life,
                <span className="block bg-gradient-to-r from-brand via-purple-500 to-violet-400 bg-clip-text pb-2 text-transparent">
                  thoughtfully organized.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-foreground-secondary sm:text-lg lg:mx-0">
                MyLife brings your plans, responsibilities, finances, goals,
                habits, notes, and important information into one connected
                personal assistant.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/download"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "min-h-12 justify-center rounded-full px-7 shadow-lg shadow-brand/20",
                  )}
                >
                  Get MyLife
                  <ArrowUpRight className="size-4" />
                </Link>

                <a
                  href="#mylife-experience"
                  className={cn(
                    buttonVariants({
                      variant: "outline",
                      size: "lg",
                    }),
                    "min-h-12 justify-center rounded-full bg-white px-7",
                  )}
                >
                  Explore features
                  <ArrowRight className="size-4" />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-foreground-secondary lg:justify-start">
                {[
                  "One personal assistant",
                  "Connected productivity tools",
                  "Built for everyday use",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-brand" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Phone showcase */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[680px]">
              <div className="absolute inset-x-8 bottom-8 top-12 rounded-[3rem] bg-gradient-to-br from-violet-200/70 to-purple-100/70 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white/80 px-4 py-6 shadow-[0_25px_80px_rgba(80,54,150,0.12)] backdrop-blur sm:rounded-[2.5rem] sm:px-7 sm:py-8 lg:px-9 lg:py-9">
                {/* Showcase heading */}
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3 sm:mb-9">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                      A closer look
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                      Your life, in one place
                    </p>
                  </div>

                  <span className="rounded-full border border-brand/10 bg-brand/5 px-3 py-1.5 text-[11px] font-medium text-brand sm:text-xs">
                    MyLife Android
                  </span>
                </div>

                {/* Phones: wider gap and controlled width */}
                <div className="mx-auto grid max-w-[520px] grid-cols-2 items-end justify-items-center gap-x-5 gap-y-5 sm:gap-x-10 lg:gap-x-16">
                  <div className="w-full min-w-0">
                    <PhoneMockup
                      screen={phoneScreens[leftIndex]}
                      index={leftIndex}
                    />
                    <p className="mx-auto mt-4 min-h-10 max-w-[175px] text-center text-[11px] font-semibold leading-5 text-foreground-secondary sm:text-sm">
                      {phoneScreens[leftIndex].label}
                    </p>
                  </div>

                  <div className="w-full min-w-0 pt-8 sm:pt-12">
                    <PhoneMockup
                      screen={phoneScreens[rightIndex]}
                      index={rightIndex}
                    />
                    <p className="mx-auto mt-4 min-h-10 max-w-[175px] text-center text-[11px] font-semibold leading-5 text-foreground-secondary sm:text-sm">
                      {phoneScreens[rightIndex].label}
                    </p>
                  </div>
                </div>

                {/* Pagination indicator */}
                <div className="mt-5 flex items-center justify-center gap-2">
                  {phoneScreens.map((screen, index) => (
                    <span
                      key={screen.src}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        index === leftIndex
                          ? "w-6 bg-brand"
                          : "w-1.5 bg-brand/20",
                      )}
                    />
                  ))}
                </div>

                <p className="mt-3 text-center text-[11px] text-foreground-muted">
                  App screen previews rotate automatically
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =======================================================
          THE MYLIFE EXPERIENCE
      ======================================================= */}
      <section
        id="mylife-experience"
        className="section-padding scroll-mt-24 bg-background"
      >
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="THE MYLIFE EXPERIENCE"
              title={
                <>
                  One assistant.{" "}
                  <span className="gradient-text">Ten useful modules.</span>
                </>
              }
              description="Explore the core tools inside the MyLife Android app. Each module has its own purpose, while working together as part of one personal organization experience."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {featurePages.map((feature, index) => {
              const Icon =
                featureIcons[feature.slug as keyof typeof featureIcons] ??
                LayoutDashboard;

              return (
                <Reveal key={feature.slug} delay={(index % 3) * 0.05}>
                  <Link
                    href={`/features/${feature.slug}`}
                    className="group block h-full rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
                  >
                    <Card className="h-full rounded-3xl border-border/70 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-brand/30 group-hover:shadow-xl group-hover:shadow-brand/5">
                      <CardContent className="flex h-full flex-col p-6 sm:p-7">
                        <div className="flex items-center justify-between">
                          <div className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                            <Icon className="size-5" />
                          </div>
                          <span className="text-xs font-semibold tracking-wider text-foreground-muted">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="mt-7 text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-brand">
                          {feature.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                          {featureDescriptions[feature.slug] ??
                            feature.description}
                        </p>

                        <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-5">
                          <span className="text-sm font-semibold text-brand">
                            Explore module
                          </span>
                          <span className="flex size-9 items-center justify-center rounded-full bg-brand/10 text-brand transition-all duration-300 group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">
                            <ArrowRight className="size-4" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =======================================================
          ANDROID APPLICATION
      ======================================================= */}
      <section className="section-padding border-y border-border/60 bg-[#faf9ff]">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <Badge className="border border-brand/15 bg-white text-brand">
                  <Smartphone className="mr-1 size-3.5" />
                  ANDROID APPLICATION
                </Badge>

                <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  More than individual features.
                  <span className="gradient-text"> A connected app.</span>
                </h2>

                <p className="mt-4 leading-7 text-foreground-secondary">
                  Built with Kotlin and Jetpack Compose, the Android application
                  brings its productivity modules together with account,
                  navigation, and device experiences.
                </p>
              </div>

              <span className="text-sm font-medium text-foreground-muted">
                Kotlin · Jetpack Compose · Material 3
              </span>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {androidCapabilities.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 0.05}>
                <CapabilityCard {...item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          BACKEND / SERVER / API
      ======================================================= */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="mb-10 max-w-3xl">
              <Badge className="border border-brand/15 bg-brand/5 text-brand">
                <Server className="mr-1 size-3.5" />
                BACKEND · SERVER · API
              </Badge>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                The services behind{" "}
                <span className="gradient-text">your experience.</span>
              </h2>

              <p className="mt-4 leading-7 text-foreground-secondary">
                The backend is organized into modules and services that support
                authentication, personal data, productivity workflows,
                analytics, and document operations.
              </p>

              <p className="mt-3 text-sm font-medium text-foreground-muted">
                Node.js · Express · JavaScript · MongoDB
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {backendCapabilities.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 0.05}>
                <CapabilityCard {...item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          WEBSITE PLATFORM
      ======================================================= */}
      <section className="section-padding border-y border-border/60 bg-[#faf9ff]">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="mb-10 max-w-3xl">
              <Badge className="border border-brand/15 bg-white text-brand">
                <MonitorSmartphone className="mr-1 size-3.5" />
                MYLIFE WEBSITE
              </Badge>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                One place to discover{" "}
                <span className="gradient-text">the whole product.</span>
              </h2>

              <p className="mt-4 leading-7 text-foreground-secondary">
                The website introduces the product, explains its capabilities,
                presents real app screenshots, and provides project and support
                information.
              </p>

              <p className="mt-3 text-sm font-medium text-foreground-muted">
                Next.js · TypeScript · Tailwind CSS · Motion
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {websiteCapabilities.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 0.05}>
                <CapabilityCard {...item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          ECOSYSTEM ARCHITECTURE
      ======================================================= */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="HOW THE ECOSYSTEM FITS TOGETHER"
              title={
                <>
                  Three parts.{" "}
                  <span className="gradient-text">One MyLife experience.</span>
                </>
              }
              description="The Android application, backend services, and product website each have a distinct role in the MyLife project."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
            {[
              {
                icon: Smartphone,
                title: "Android app",
                subtitle: "The user experience",
                text: "The place where users manage tasks, events, finances, habits, notes, and other personal information.",
              },
              {
                icon: Cloud,
                title: "Backend services",
                subtitle: "The application layer",
                text: "The API and database services that handle account access, data operations, business logic, and application workflows.",
              },
              {
                icon: MonitorSmartphone,
                title: "Product website",
                subtitle: "The public product presence",
                text: "The website that explains MyLife, showcases its features, and provides product, project, and support information.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <Card className="h-full rounded-3xl border-border/70 bg-white shadow-sm">
                  <CardContent className="p-6 sm:p-7">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                      <item.icon className="size-5" />
                    </div>

                    <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-brand">
                      {item.subtitle}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                      {item.text}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          FINAL CTA
      ======================================================= */}
      <section className="bg-[#f8f7fc] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#21163f] px-6 py-14 text-center shadow-xl sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-32 -z-10 size-80 rounded-full border border-white/10"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-44 -left-24 -z-10 size-96 rounded-full border border-white/10"
              />

              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white/10 text-purple-200">
                <BookOpen className="size-5" />
              </div>

              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Make room for what matters.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-purple-100/75">
                Bring your daily planning and personal organization together
                with MyLife.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/download"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-[#38236f] transition-colors hover:bg-purple-50"
                >
                  Get MyLife
                  <ArrowUpRight className="size-4" />
                </Link>

                <Link
                  href="/"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Visit homepage
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
