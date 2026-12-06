"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Image as ImageIcon,
  Search,
  Smartphone,
  X,
} from "lucide-react";

type Screenshot = {
  id: string;
  title: string;
  category: string;
  src: string;
  number: number;
};

const screenshotGroups = [
  {
    name: "Dashboard",
    slug: "dashboard",
    description: "Your daily overview, all in one place.",
    prefix: "dashboard-screen",
    count: 5,
  },
  {
    name: "Tasks",
    slug: "tasks",
    description: "Organise your work and stay focused.",
    prefix: "tasks-screen",
    count: 4,
  },
  {
    name: "Reminders",
    slug: "reminders",
    description: "Keep important things on your radar.",
    prefix: "reminders-screen",
    count: 5,
  },
  {
    name: "Calendar",
    slug: "calendar",
    description: "See your schedule and upcoming events.",
    prefix: "calender-screen",
    count: 6,
  },
  {
    name: "Finance",
    slug: "finance",
    description: "Keep track of income and expenses.",
    prefix: "finance-screen",
    count: 12,
  },
  {
    name: "Goals",
    slug: "goals",
    description: "Turn your plans into measurable progress.",
    prefix: "goal-screen",
    count: 13,
  },
  {
    name: "Habits",
    slug: "habits",
    description: "Build routines and track consistency.",
    prefix: "habit-screen",
    count: 8,
  },
  {
    name: "Notes",
    slug: "notes",
    description: "Capture ideas and information quickly.",
    prefix: "notes-screen",
    count: 6,
  },
  {
    name: "Journal",
    slug: "journal",
    description: "Keep your thoughts and daily reflections.",
    prefix: "journal-screen",
    count: 5,
  },
  {
    name: "Documents",
    slug: "documents",
    description: "Keep important files organised.",
    prefix: "documents-screen",
    count: 3,
  },
];

const imageBase = "/app-images/app-screenshots/app-features-screen";

const screenshots: Screenshot[] = screenshotGroups.flatMap((group) =>
  Array.from({ length: group.count }, (_, index) => ({
    id: `${group.slug}-${index + 1}`,
    title: `${group.name} Screen ${index + 1}`,
    category: group.name,
    src: `${imageBase}/${group.slug}/${group.prefix}-${index + 1}.jpg`,
    number: index + 1,
  })),
);

const totalScreenshots = screenshots.length;

export default function ScreenshotsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedScreenshot, setSelectedScreenshot] =
    useState<Screenshot | null>(null);

  const filteredScreenshots = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return screenshots.filter((screenshot) => {
      const matchesCategory =
        activeCategory === "All" || screenshot.category === activeCategory;

      const matchesSearch =
        !query ||
        screenshot.title.toLowerCase().includes(query) ||
        screenshot.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const selectedIndex = selectedScreenshot
    ? filteredScreenshots.findIndex((item) => item.id === selectedScreenshot.id)
    : -1;

  const openPrevious = () => {
    if (selectedIndex > 0) {
      setSelectedScreenshot(filteredScreenshots[selectedIndex - 1]);
    }
  };

  const openNext = () => {
    if (selectedIndex >= 0 && selectedIndex < filteredScreenshots.length - 1) {
      setSelectedScreenshot(filteredScreenshots[selectedIndex + 1]);
    }
  };

  useEffect(() => {
    if (!selectedScreenshot) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedScreenshot(null);
      if (event.key === "ArrowLeft") openPrevious();
      if (event.key === "ArrowRight") openNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedScreenshot, selectedIndex, filteredScreenshots]);

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <main className="min-h-screen bg-[#FAFAFC]">
      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="overflow-hidden border-b border-[#ECEAF2] bg-white">
        <div className="container">
          <div className="mx-auto grid max-w-6xl items-center gap-10 py-9 sm:gap-12 sm:py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-14">
            {/* Hero content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E1FC] bg-[#F7F3FF] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-brand">
                <Camera size={14} />
                MyLife App Gallery
              </div>

              <h1 className="mt-5 text-[2.65rem] font-semibold leading-[1.09] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.65rem]">
                A closer look at
                <br />
                <span className="text-brand">MyLife in action.</span>
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-7 text-foreground-secondary sm:text-base sm:leading-8">
                Explore the real MyLife Android experience. Take a closer look
                at the screens designed to bring your tasks, finances,
                reminders, goals and everyday activities together.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#gallery"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-dark"
                >
                  Explore screenshots
                  <ArrowRight size={16} />
                </a>

                <Link
                  href="/features"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#E7E4ED] bg-white px-5 text-sm font-semibold text-foreground transition hover:border-brand/40 hover:text-brand"
                >
                  Explore features
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              {/* Compact statistics */}
              <div className="mt-8 grid max-w-lg grid-cols-3 border-t border-[#ECEAF2] pt-6">
                <div>
                  <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {totalScreenshots}
                  </p>
                  <p className="mt-1 text-[11px] text-foreground-secondary sm:text-xs">
                    Screenshots
                  </p>
                </div>

                <div className="border-l border-[#ECEAF2] pl-5 sm:pl-7">
                  <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    10
                  </p>
                  <p className="mt-1 text-[11px] text-foreground-secondary sm:text-xs">
                    Feature modules
                  </p>
                </div>

                <div className="border-l border-[#ECEAF2] pl-5 sm:pl-7">
                  <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Android
                  </p>
                  <p className="mt-1 text-[11px] text-foreground-secondary sm:text-xs">
                    Platform
                  </p>
                </div>
              </div>
            </div>

            {/* App preview */}
            <div className="relative mx-auto w-full max-w-[285px] lg:max-w-[310px]">
              <div className="absolute inset-10 rounded-full bg-[#EEE7FF] blur-3xl" />

              <div className="relative rounded-[27px] border border-[#E8E3F1] bg-white p-2.5 shadow-[0_20px_55px_rgba(38,24,75,0.12)]">
                <div className="overflow-hidden rounded-[19px] bg-[#F5F3FA]">
                  <div className="flex items-center justify-between border-b border-[#E9E5F0] bg-white px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="size-2 rounded-full bg-brand" />
                      <span className="text-xs font-semibold text-foreground">
                        MyLife
                      </span>
                    </div>
                    <span className="text-[10px] text-foreground-muted">
                      Dashboard
                    </span>
                  </div>

                  <div className="relative aspect-[9/17] w-full">
                    <Image
                      src={`${imageBase}/dashboard/dashboard-screen-2.jpg`}
                      alt="MyLife Android application dashboard"
                      fill
                      priority
                      sizes="(max-width: 768px) 75vw, 310px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-5 rounded-xl border border-[#EAE6F1] bg-white px-3.5 py-3 shadow-lg sm:-left-8">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                    <Smartphone size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      MyLife Android
                    </p>
                    <p className="mt-0.5 text-[10px] text-foreground-secondary">
                      Application preview
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SCREENSHOT GALLERY
      ========================================= */}
      <section id="gallery" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl">
            {/* Gallery heading */}
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
                  Browse the application
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-[2.5rem]">
                  Explore every screen.
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground-secondary sm:text-base">
                  Browse the MyLife experience by feature. Select any screenshot
                  to inspect the interface in a larger view.
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-foreground-secondary">
                <Grid2X2 size={17} className="text-brand" />
                <span>
                  Showing{" "}
                  <strong className="text-foreground">
                    {filteredScreenshots.length}
                  </strong>{" "}
                  of {totalScreenshots} screenshots
                </span>
              </div>
            </div>

            {/* Search */}
            <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-[#EAE7F0] bg-white p-3.5 shadow-sm sm:flex-row sm:items-center sm:p-4">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground-muted"
                />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search screenshots or features..."
                  aria-label="Search screenshots"
                  className="h-12 w-full rounded-xl border border-[#E9E6EF] bg-[#FAFAFC] pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-foreground-muted focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
                />
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#E9E6EF] px-5 text-sm font-semibold text-foreground-secondary transition hover:border-brand/30 hover:text-brand"
              >
                Reset filters
                <X size={15} />
              </button>
            </div>

            {/* Category filters */}
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                <Grid2X2 size={14} />
                Filter by module
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", ...screenshotGroups.map((group) => group.name)].map(
                  (category) => {
                    const isActive = activeCategory === category;

                    const count =
                      category === "All"
                        ? totalScreenshots
                        : (screenshotGroups.find(
                            (group) => group.name === category,
                          )?.count ?? 0);

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        aria-pressed={isActive}
                        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                          isActive
                            ? "border-brand bg-brand text-white shadow-sm"
                            : "border-[#E8E5ED] bg-white text-foreground-secondary hover:border-brand/40 hover:text-brand"
                        }`}
                      >
                        {category}

                        <span
                          className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-[#F1EFF5] text-foreground-muted"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            {/* Image grid */}
            <div className="mt-8">
              {filteredScreenshots.length > 0 ? (
                <>
                  <div className="mb-6 flex items-center justify-between border-b border-[#EAE7F0] pb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {activeCategory === "All"
                          ? "All application screens"
                          : `${activeCategory} screens`}
                      </h3>

                      <p className="mt-1 text-xs text-foreground-secondary">
                        Select an image to view the full screenshot.
                      </p>
                    </div>

                    <span className="hidden rounded-lg bg-white px-3 py-2 text-xs font-medium text-foreground-secondary sm:inline-flex">
                      {filteredScreenshots.length} images
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
                    {filteredScreenshots.map((screenshot, index) => (
                      <button
                        key={screenshot.id}
                        type="button"
                        onClick={() => setSelectedScreenshot(screenshot)}
                        aria-label={`View ${screenshot.title}`}
                        className="group min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
                      >
                        <div className="relative overflow-hidden rounded-2xl border border-[#E9E6EF] bg-white p-2 shadow-[0_2px_8px_rgba(20,20,40,0.035)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-[0_12px_30px_rgba(50,35,90,0.10)] sm:p-2.5">
                          <div className="relative aspect-[9/17] overflow-hidden rounded-xl bg-[#F3F1F7]">
                            <Image
                              src={screenshot.src}
                              alt={`MyLife ${screenshot.category} application screen ${screenshot.number}`}
                              fill
                              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                              className="object-contain transition duration-500 group-hover:scale-[1.025]"
                              loading={index < 10 ? "eager" : "lazy"}
                            />

                            <div className="absolute inset-0 flex items-center justify-center bg-[#171324]/0 transition duration-300 group-hover:bg-[#171324]/15">
                              <span className="flex size-11 scale-90 items-center justify-center rounded-full bg-white text-brand opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                                <ArrowUpRight size={20} />
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="px-1 pt-3">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-sm font-semibold text-foreground transition group-hover:text-brand">
                              {screenshot.title}
                            </p>

                            <span className="shrink-0 text-[10px] font-medium text-foreground-muted">
                              {String(screenshot.number).padStart(2, "0")}
                            </span>
                          </div>

                          <p className="mt-1 text-xs text-foreground-secondary">
                            {screenshot.category}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#DCD7E7] bg-white px-5 py-20 text-center">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#F0EBFF] text-brand">
                    <ImageIcon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    No screenshots found
                  </h3>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-foreground-secondary">
                    Try another search term or select a different feature
                    category to explore the gallery.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                  >
                    Clear filters
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          FEATURE DIRECTORY
      ========================================= */}
      <section className="border-y border-[#ECEAF2] bg-white py-14 sm:py-18">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
                Explore by feature
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                One app. Different parts of your life.
              </h2>

              <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
                Explore individual MyLife modules and see how each feature helps
                bring your everyday activities together.
              </p>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {screenshotGroups.map((group) => (
                <Link
                  key={group.slug}
                  href={`/features/${group.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-[#EAE7F0] bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md"
                >
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground transition group-hover:text-brand">
                      {group.name}
                    </h3>

                    <p className="mt-1 text-xs leading-6 text-foreground-secondary">
                      {group.description}
                    </p>

                    <p className="mt-2 text-[11px] font-medium text-foreground-muted">
                      {group.count} screenshots
                    </p>
                  </div>

                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EFFF] text-brand transition group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          FINAL CTA
      ========================================= */}
      <section className="bg-[#F8F6FF] py-14 sm:py-20">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl rounded-3xl border border-[#E8E1F8] bg-white px-6 py-11 text-center shadow-sm sm:px-12 sm:py-16">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#F0EBFF] text-brand">
              <Smartphone size={25} />
            </div>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Ready to explore MyLife?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-foreground-secondary sm:text-base">
              Discover the features, explore the project and learn more about
              the MyLife Android application.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/features"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Explore all features
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/about"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#E7E4ED] px-6 text-sm font-semibold text-foreground transition hover:border-brand/30 hover:text-brand"
              >
                About MyLife
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          FULL-SCREEN IMAGE VIEWER
      ========================================= */}
      {selectedScreenshot && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#100D18]/95 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot preview"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedScreenshot(null);
            }
          }}
        >
          <div className="relative flex h-full w-full max-w-6xl flex-col">
            {/* Viewer header */}
            <div className="flex shrink-0 items-center justify-between gap-4 py-3 text-white sm:py-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold sm:text-base">
                  {selectedScreenshot.title}
                </p>

                <p className="mt-1 text-xs text-white/55">
                  {selectedScreenshot.category} · {selectedIndex + 1} of{" "}
                  {filteredScreenshots.length}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedScreenshot(null)}
                aria-label="Close preview"
                className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/15 text-white transition hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Main image */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center gap-2 sm:gap-6">
              <button
                type="button"
                onClick={openPrevious}
                disabled={selectedIndex <= 0}
                aria-label="Previous screenshot"
                className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-25 sm:size-12"
              >
                <ChevronLeft size={24} />
              </button>

              <div className="relative h-full min-w-0 flex-1">
                <Image
                  src={selectedScreenshot.src}
                  alt={`${selectedScreenshot.title} enlarged`}
                  fill
                  sizes="(max-width: 768px) 75vw, 70vw"
                  className="object-contain"
                  priority
                />
              </div>

              <button
                type="button"
                onClick={openNext}
                disabled={selectedIndex >= filteredScreenshots.length - 1}
                aria-label="Next screenshot"
                className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-25 sm:size-12"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Viewer footer */}
            <div className="flex shrink-0 items-center justify-center gap-5 py-4 text-xs text-white/60">
              <span className="inline-flex items-center gap-2">
                <Smartphone size={14} className="text-[#B6A1FF]" />
                MyLife Android screenshot
              </span>

              <span className="hidden sm:inline">
                Use ← → to navigate · Esc to close
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
