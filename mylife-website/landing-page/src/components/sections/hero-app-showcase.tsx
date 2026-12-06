"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeftRight, CheckCircle2 } from "lucide-react";

const SCREENSHOT_BASE = "/app-images/app-screenshots/app-features-screen";

const screenshotCategories = [
  {
    name: "Dashboard",
    folder: "dashboard",
    prefix: "dashboard-screen",
    count: 5,
  },
  { name: "Tasks", folder: "tasks", prefix: "tasks-screen", count: 4 },
  { name: "Calendar", folder: "calendar", prefix: "calender-screen", count: 6 },
  {
    name: "Reminders",
    folder: "reminders",
    prefix: "reminders-screen",
    count: 5,
  },
  { name: "Finance", folder: "finance", prefix: "finance-screen", count: 12 },
  { name: "Goals", folder: "goals", prefix: "goal-screen", count: 13 },
  { name: "Habits", folder: "habits", prefix: "habit-screen", count: 8 },
  { name: "Notes", folder: "notes", prefix: "notes-screen", count: 6 },
  { name: "Journal", folder: "journal", prefix: "journal-screen", count: 5 },
  {
    name: "Documents",
    folder: "documents",
    prefix: "documents-screen",
    count: 3,
  },
];

const allScreenshots = screenshotCategories.flatMap((category) =>
  Array.from({ length: category.count }, (_, index) => ({
    name: category.name,
    src: `${SCREENSHOT_BASE}/${category.folder}/${category.prefix}-${index + 1}.jpg`,
    alt: `MyLife ${category.name.toLowerCase()} app screen ${index + 1}`,
  })),
);

function PhoneFrame({
  screen,
  position,
}: {
  screen: (typeof allScreenshots)[number];
  position: "left" | "right";
}) {
  return (
    <div
      className={`relative w-full max-w-[226px] rounded-[2.25rem] border-[6px] border-[#25232c] bg-[#25232c] p-[5px] shadow-[0_25px_65px_rgba(32,24,52,0.20)] ${
        position === "left"
          ? "-rotate-[5deg] translate-y-5"
          : "rotate-[5deg] -translate-y-3"
      }`}
    >
      <div className="relative aspect-[9/19.2] overflow-hidden rounded-[1.72rem] bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen.src}
            className="absolute inset-0"
            initial={{ opacity: 0.3, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              fill
              sizes="(max-width: 640px) 42vw, 226px"
              className="object-contain object-top"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function HeroAppShowcase() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSlideIndex((current) => (current + 2) % allScreenshots.length);
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, []);

  const leftScreen = allScreenshots[slideIndex];
  const rightScreen = allScreenshots[(slideIndex + 1) % allScreenshots.length];

  const progress = Math.floor((slideIndex / allScreenshots.length) * 100);

  return (
    <div className="relative mx-auto w-full max-w-[590px]">
      {/* Soft background behind the devices */}
      <div className="pointer-events-none absolute inset-x-5 bottom-8 top-8 rounded-[3rem] bg-[#eee9fb] blur-2xl" />

      {/* Phone presentation */}
      <div className="relative flex items-center justify-center gap-3 px-1 pb-10 pt-5 sm:gap-7 sm:px-5 sm:pb-12">
        <PhoneFrame screen={leftScreen} position="left" />

        <PhoneFrame screen={rightScreen} position="right" />

        {/* Small status label */}
        <div className="absolute bottom-0 left-0 z-20 flex items-center gap-2.5 rounded-xl border border-[#eeeaf3] bg-white px-3 py-2.5 shadow-[0_8px_28px_rgba(40,30,70,0.09)] sm:bottom-3 sm:left-1">
          <span className="flex size-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={17} />
          </span>

          <span>
            <span className="block text-xs font-semibold text-foreground">
              Everything in one place
            </span>
            <span className="mt-0.5 block text-[10px] text-foreground-muted">
              Your personal workspace
            </span>
          </span>
        </div>

        {/* Feature category indicator */}
        <div className="absolute right-0 top-1 z-20 flex items-center gap-2 rounded-xl border border-[#eeeaf3] bg-white px-3 py-2 shadow-[0_8px_24px_rgba(40,30,70,0.08)] sm:right-2 sm:top-3">
          <ArrowLeftRight size={14} className="text-brand" />
          <span className="text-[11px] font-semibold text-foreground">
            {leftScreen.name} · {rightScreen.name}
          </span>
        </div>
      </div>

      {/* Carousel progress */}
      <div className="mt-3 flex flex-col items-center gap-2.5">
        <div
          className="h-1 w-28 overflow-hidden rounded-full bg-[#e9e3f5]"
          role="progressbar"
          aria-label="App screenshot carousel progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <motion.div
            className="h-full rounded-full bg-brand"
            animate={{ width: `${Math.max(progress, 3)}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>

        <p className="text-[10px] font-medium tracking-wide text-foreground-muted">
          EXPLORE THE MYLIFE APP · {allScreenshots.length} SCREENS
        </p>
      </div>
    </div>
  );
}
