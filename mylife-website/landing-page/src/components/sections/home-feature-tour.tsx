"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  X,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Home,
  Sparkles,
  CalendarDays,
  CheckSquare,
  Bell,
  Wallet,
  Target,
  Repeat2,
  FileText,
  BookOpen,
  NotebookPen,
  LayoutDashboard,
  Play,
  Pause,
} from "lucide-react";

const screenshotGroups = [
  {
    name: "Dashboard",
    folder: "dashboard",
    prefix: "dashboard-screen",
    count: 5,
  },
  {
    name: "Tasks",
    folder: "tasks",
    prefix: "tasks-screen",
    count: 4,
  },
  {
    name: "Calendar",
    folder: "calendar",
    prefix: "calender-screen",
    count: 6,
  },
  {
    name: "Reminders",
    folder: "reminders",
    prefix: "reminders-screen",
    count: 5,
  },
  {
    name: "Finance",
    folder: "finance",
    prefix: "finance-screen",
    count: 12,
  },
  {
    name: "Goals",
    folder: "goals",
    prefix: "goal-screen",
    count: 13,
  },
  {
    name: "Habits",
    folder: "habits",
    prefix: "habit-screen",
    count: 8,
  },
  {
    name: "Notes",
    folder: "notes",
    prefix: "notes-screen",
    count: 6,
  },
  {
    name: "Journal",
    folder: "journal",
    prefix: "journal-screen",
    count: 5,
  },
  {
    name: "Documents",
    folder: "documents",
    prefix: "documents-screen",
    count: 3,
  },
];

const screenshotSlides = screenshotGroups.flatMap((group) =>
  Array.from({ length: group.count }, (_, index) => ({
    src: `/app-images/app-screenshots/app-features-screen/${group.folder}/${group.prefix}-${index + 1}.jpg`,
    title: group.name,
    number: index + 1,
  })),
);

const features = [
  {
    name: "Dashboard",
    description:
      "Your day at a glance. See your priorities and activity in one place.",
    href: "/features/dashboard",
    icon: LayoutDashboard,
    color: "bg-violet-50 text-violet-600",
  },
  {
    name: "Tasks",
    description:
      "Organize your work, manage priorities and keep moving forward.",
    href: "/features/tasks",
    icon: CheckSquare,
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "Calendar",
    description: "Keep appointments, events and important dates together.",
    href: "/features/calendar",
    icon: CalendarDays,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    name: "Reminders",
    description: "Remember the little things that make a big difference.",
    href: "/features/reminders",
    icon: Bell,
    color: "bg-amber-50 text-amber-600",
  },
  {
    name: "Finance",
    description: "Track income, expenses and understand your finances.",
    href: "/features/finance",
    icon: Wallet,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    name: "Goals",
    description: "Set meaningful goals and celebrate your progress.",
    href: "/features/goals",
    icon: Target,
    color: "bg-orange-50 text-orange-600",
  },
  {
    name: "Habits",
    description: "Build positive routines through consistent daily actions.",
    href: "/features/habits",
    icon: Repeat2,
    color: "bg-pink-50 text-pink-600",
  },
  {
    name: "Notes",
    description: "Capture ideas and keep useful information close.",
    href: "/features/notes",
    icon: NotebookPen,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    name: "Journal",
    description: "Make space for reflection and your personal thoughts.",
    href: "/features/journal",
    icon: BookOpen,
    color: "bg-purple-50 text-purple-600",
  },
  {
    name: "Documents",
    description: "Keep important personal documents organized and accessible.",
    href: "/features/documents",
    icon: FileText,
    color: "bg-rose-50 text-rose-600",
  },
];

const usefulLinks = [
  { label: "Explore all features", href: "/features" },
  { label: "App screenshots", href: "/screenshots" },
  { label: "About MyLife", href: "/about" },
  { label: "Help & support", href: "/help" },
];

export function HomeFeatureTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeFeature, setActiveFeature] = useState("Dashboard");

  const currentSlide = screenshotSlides[activeSlide];
  const secondarySlide =
    screenshotSlides[(activeSlide + 1) % screenshotSlides.length];

  const progress = useMemo(
    () => ((activeSlide + 1) / screenshotSlides.length) * 100,
    [activeSlide],
  );

  // Open the welcome tour five seconds after the homepage mounts.
  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => window.clearTimeout(openTimer);
  }, []);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % screenshotSlides.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!currentSlide) return;
    setActiveFeature(currentSlide.title);
  }, [currentSlide]);

  if (!isOpen) return null;

  const showPrevious = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + screenshotSlides.length) % screenshotSlides.length,
    );
  };

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % screenshotSlides.length);
  };

  const closeTour = () => setIsOpen(false);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171326]/65 p-2 backdrop-blur-md sm:p-4 lg:p-6"
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        className="relative flex h-[min(900px,94dvh)] max-h-[94dvh] w-full max-w-[1240px] flex-col overflow-hidden rounded-[24px] border border-white/70 bg-[#FCFBFF] shadow-[0_30px_100px_rgba(18,10,42,0.35)] sm:rounded-[30px]"
      >
        {/* Header */}
        <header className="relative flex shrink-0 items-center justify-between border-b border-[#EEEAF6] bg-white/90 px-4 py-3.5 sm:px-7 sm:py-4">
          <Link href="/" className="group flex items-center gap-3">
            <Image
              src="/app-images/app-icon/app-icon.png"
              alt="MyLife app icon"
              width={44}
              height={44}
              priority
              className="size-10 rounded-xl object-cover shadow-sm sm:size-11"
            />
            <span className="text-lg font-extrabold tracking-tight text-[#211D2B]">
              MyLife<span className="text-[#7654E8]">.</span>
            </span>
            <span className="hidden rounded-full border border-[#EAE6F1] bg-[#FAF9FC] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#777184] sm:inline-flex">
              Product tour
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-[#898392] sm:block">
              Discover your everyday workspace
            </span>
            <button
              type="button"
              onClick={closeTour}
              aria-label="Close welcome tour"
              className="flex size-10 items-center justify-center rounded-xl border border-[#EAE6F1] bg-white text-[#625D6D] transition hover:border-[#D8CCFF] hover:bg-[#F5F1FF] hover:text-[#7654E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654E8]"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        {/* Main content */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[0.92fr_1.08fr] lg:overflow-hidden">
          {/* Left: features */}
          <div className="flex min-h-0 flex-col px-5 py-6 sm:px-8 sm:py-8 lg:overflow-y-auto lg:border-r lg:border-[#EEEAF6] lg:px-9 lg:py-9">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8E0FF] bg-[#F5F1FF] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#7654E8]">
                <Sparkles size={13} />
                One space. More possibilities.
              </div>

              <h2
                id="tour-title"
                className="max-w-lg text-[30px] font-extrabold leading-[1.12] tracking-[-0.055em] text-[#211D2B] sm:text-4xl"
              >
                A little more order.
                <span className="block text-[#7654E8]">A lot more life.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#777184]">
                Meet MyLife — your personal space to organize your day, build
                better habits, manage your finances and keep what matters close.
              </p>
            </div>

            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#898392]">
                  Explore what you can do
                </p>
                <span className="text-[11px] font-semibold text-[#A29BAD]">
                  10 features
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  const isActive = activeFeature === feature.name;

                  return (
                    <Link
                      key={feature.name}
                      href={feature.href}
                      className={`group flex min-w-0 items-center gap-3 rounded-2xl border p-3 transition-all duration-200 ${
                        isActive
                          ? "border-[#D9CEFF] bg-[#F5F1FF] shadow-[0_4px_16px_rgba(118,84,232,0.07)]"
                          : "border-transparent bg-white hover:border-[#EAE3FF] hover:bg-[#FAF8FF]"
                      }`}
                    >
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${feature.color}`}
                      >
                        <Icon size={19} strokeWidth={2} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-bold text-[#302B3C]">
                          {feature.name}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-[11px] leading-4 text-[#898392]">
                          {feature.description}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={16}
                        className={`shrink-0 transition ${
                          isActive
                            ? "text-[#7654E8]"
                            : "text-[#B3ACBF] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7654E8]"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#EAE4F5] bg-white p-4">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#F0EBFF] text-[#7654E8]">
                  <Sparkles size={17} />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#302B3C]">
                    Designed around your everyday life
                  </p>
                  <p className="mt-1 text-[11px] text-[#898392]">
                    Everything important, together.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: responsive Android phone showcase */}
          <div className="relative flex min-h-[520px] flex-col items-center justify-between overflow-hidden border-t border-[#EEEAF6] bg-[radial-gradient(ellipse_at_50%_38%,#EEE8FF_0%,#F8F7FC_55%,#F4F2F9_100%)] px-4 py-5 sm:min-h-[600px] sm:px-7 lg:min-h-0 lg:border-l lg:border-t-0 lg:px-5 lg:py-5">
            <div className="pointer-events-none absolute -left-16 top-20 size-56 rounded-full border border-[#E5DCFF]/80" />
            <div className="pointer-events-none absolute -right-20 bottom-12 size-64 rounded-full border border-[#E5DCFF]/80" />
            <div className="pointer-events-none absolute right-[18%] top-[16%] size-2 rounded-full bg-[#A78BFA]" />
            <div className="pointer-events-none absolute bottom-[22%] left-[12%] size-2.5 rounded-full bg-[#C4B5FD]" />

            <div className="relative z-10 flex w-full max-w-[620px] items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8B7AAE]">
                  MyLife on Android
                </p>
                <p className="mt-1 truncate text-sm font-bold tracking-tight text-[#302B3C] sm:text-base">
                  {currentSlide.title} experience
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-white/90 bg-white/90 px-3 py-1.5 text-[10px] font-bold tabular-nums text-[#7654E8] shadow-sm sm:text-[11px]">
                {activeSlide + 1} / {screenshotSlides.length}
              </span>
            </div>

            {/* One Android device on small screens; two on wide screens. */}
            <div className="relative z-10 flex min-h-0 w-full flex-1 items-center justify-center gap-3 py-4 sm:gap-5 lg:gap-3 xl:gap-6">
              {/* Main phone */}
              <div className="flex h-full max-h-[min(54dvh,520px)] min-h-0 items-center justify-center">
                <div className="relative h-[min(50dvh,460px)] max-h-full aspect-[9/19.3] shrink-0 rounded-[34px] border-[6px] border-[#252430] bg-[#252430] p-[5px] shadow-[0_24px_55px_rgba(37,30,60,0.24)] sm:h-[min(58dvh,510px)] sm:rounded-[40px] sm:border-[7px] lg:h-[min(55dvh,490px)] xl:h-[min(59dvh,530px)]">
                  <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-white sm:rounded-[31px]">
                    <Image
                      key={currentSlide.src}
                      src={currentSlide.src}
                      alt={`MyLife ${currentSlide.title} Android app screen ${currentSlide.number}`}
                      fill
                      priority
                      sizes="(max-width: 1023px) 240px, 220px"
                      className="object-contain"
                    />
                    {/* Android-style punch-hole camera, not an iPhone notch. */}
                    <span className="pointer-events-none absolute left-1/2 top-1.5 z-20 size-2 -translate-x-1/2 rounded-full border border-[#45434D] bg-[#17161D] shadow-[0_0_0_2px_rgba(255,255,255,0.75)]" />
                  </div>
                </div>
              </div>

              {/* Secondary phone appears only when there is enough horizontal room. */}
              <div className="hidden h-full max-h-[min(54dvh,520px)] min-h-0 items-center justify-center lg:flex">
                <div className="relative h-[min(45dvh,410px)] max-h-full aspect-[9/19.3] shrink-0 rounded-[32px] border-[6px] border-[#34313F] bg-[#34313F] p-[5px] shadow-[0_18px_42px_rgba(37,30,60,0.18)] xl:h-[min(49dvh,455px)]">
                  <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-white">
                    <Image
                      key={secondarySlide.src}
                      src={secondarySlide.src}
                      alt={`MyLife ${secondarySlide.title} Android app screen ${secondarySlide.number}`}
                      fill
                      sizes="(min-width: 1024px) 190px, 210px"
                      className="object-contain"
                    />
                    <span className="pointer-events-none absolute left-1/2 top-1.5 z-20 size-2 -translate-x-1/2 rounded-full border border-[#45434D] bg-[#17161D] shadow-[0_0_0_2px_rgba(255,255,255,0.75)]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Controls stay in the panel flow, so they never overlap the devices. */}
            <div className="relative z-10 w-full max-w-[620px] shrink-0">
              <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-[#E7E1F2]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#9272FF] to-[#6844DF] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/75 px-3 py-2.5 shadow-[0_5px_18px_rgba(48,35,80,0.05)] backdrop-blur-sm sm:px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((value) => !value)}
                    aria-label={
                      isPlaying ? "Pause slideshow" : "Play slideshow"
                    }
                    className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#EAE6F1] bg-white text-[#7654E8] transition hover:border-[#D8CCFF] hover:bg-[#F5F1FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654E8]"
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                  <span className="truncate text-[10px] font-medium text-[#898392] sm:text-[11px]">
                    Auto-playing app screenshots
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous screenshot"
                    className="flex size-9 items-center justify-center rounded-xl border border-[#EAE6F1] bg-white text-[#625D6D] transition hover:border-[#D8CCFF] hover:bg-[#F5F1FF] hover:text-[#7654E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654E8]"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next screenshot"
                    className="flex size-9 items-center justify-center rounded-xl bg-[#7654E8] text-white shadow-[0_5px_14px_rgba(118,84,232,0.22)] transition hover:bg-[#6240D2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654E8] focus-visible:ring-offset-2"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
              <p className="mt-2 text-center text-[10px] font-medium text-[#9A93A6]">
                A closer look at the MyLife Android experience
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="flex shrink-0 flex-col gap-4 border-t border-[#EEEAF6] bg-white px-5 py-4 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#302B3C]">
              Make more room for what matters.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              {usefulLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1 text-[10px] font-medium text-[#898392] transition hover:text-[#7654E8]"
                >
                  {link.label}
                  <ArrowUpRight size={11} />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={closeTour}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE6F1] bg-white px-5 text-xs font-bold text-[#625D6D] transition hover:border-[#D8CCFF] hover:bg-[#F8F5FF] hover:text-[#7654E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654E8]"
            >
              Close tour
            </button>

            <Link
              href="/features"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8765F2] to-[#6844DF] px-5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(118,84,232,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_9px_24px_rgba(118,84,232,0.3)]"
            >
              Explore MyLife
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </footer>
      </section>
    </div>
  );
}
