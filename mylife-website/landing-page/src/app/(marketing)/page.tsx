import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  Smartphone,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { createPageMetadata } from "@/lib/seo";

import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

import { HeroAppShowcase } from "@/components/sections/hero-app-showcase";
import { PhoneShowcase } from "@/components/sections/phone-showcase";
import { FeatureHighlights } from "@/components/sections/feature-highlights";
import { ProductivityOverview } from "@/components/sections/productivity-overview";
import { HowItWorks } from "@/components/sections/how-it-works";
// import { AppScreenshots } from "@/components/sections/app-screenshots";
import { TechnologyHighlights } from "@/components/sections/technology-highlights";
import { DeveloperIntro } from "@/components/sections/developer-intro";
import { RoadmapPreview } from "@/components/sections/roadmap-preview";
import { FAQPreview } from "@/components/sections/faq-preview";
import { FinalCTA } from "@/components/sections/final-cta";

import { HomeFeatureTour } from "@/components/sections/home-feature-tour";

// ==========================================
// HOMEPAGE
// ==========================================

export const metadata = createPageMetadata({
  title: "MyLife – Your Personal Life Management App",
  description:
    "Discover MyLife, an Android personal assistant for organising tasks, reminders, finances, calendar events, goals, habits, notes, journals and documents.",
  path: "/",
  keywords: [
    "MyLife Android app",
    "personal life management app",
    "personal assistant for Android",
    "daily productivity app",
    "task and habit tracker",
  ],
});

export default function HomePage() {
  return (
    <>
      <HomeFeatureTour />

      {/* ==========================================
          SECTION 1: HERO
      ========================================== */}

      <section className="relative isolate overflow-hidden border-b border-[#eeeaf5] bg-[#fbfaff]">
        {/* Subtle background treatment */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] bg-gradient-to-l from-[#f1ecff] to-transparent lg:block" />

        <div className="container relative grid min-h-[680px] items-center gap-10 py-16 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:py-16">
          {/* Hero content */}
          <div className="relative z-10 mx-auto w-full max-w-xl lg:mx-0">
            <Reveal>
              <Badge variant="default" size="lg">
                <Sparkles size={14} />
                Your all-in-one personal assistant
              </Badge>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-7 text-[clamp(2.8rem,6vw,5rem)] font-bold leading-[1.04] tracking-[-0.055em] text-foreground">
                Your life,
                <br />
                beautifully
                <br />
                <span className="gradient-text">organized.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 max-w-[510px] text-base leading-8 text-foreground-secondary sm:text-lg">
                Bring your tasks, reminders, finances, goals, habits, notes,
                journal, and documents together with MyLife. One thoughtful
                space for everything that matters.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-col gap-3 min-[430px]:flex-row">
                <Link
                  href="/download"
                  className={cn(
                    buttonVariants({ size: "xl" }),
                    "gap-2 shadow-[0_8px_22px_rgba(118,84,232,0.20)]",
                  )}
                >
                  Explore MyLife
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/features"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "xl" }),
                    "gap-2 border-[#e7e1f0] bg-white",
                  )}
                >
                  Discover features
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-foreground-secondary">
                <span className="flex items-center gap-2">
                  <Check size={15} className="text-emerald-600" />
                  All-in-one organization
                </span>

                <span className="flex items-center gap-2">
                  <Check size={15} className="text-emerald-600" />
                  Designed for everyday life
                </span>
              </div>
            </Reveal>
          </div>

          {/* Real Android app screenshots */}
          <Reveal delay={0.2} className="w-full">
            <HeroAppShowcase />
          </Reveal>
        </div>
      </section>

      {/* ==========================================
    SECTION 2: MEET YOUR PERSONAL ASSISTANT
========================================== */}

      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="container">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24">
            {/* LEFT: PRODUCT SHOWCASE */}

            <Reveal className="relative order-2 lg:order-1">
              <div className="relative mx-auto max-w-[520px]">
                {/* Product preview panel */}
                <div className="relative overflow-hidden rounded-[28px] border border-[#ebe7f2] bg-[#faf9fd] px-4 pb-8 pt-8 sm:px-8 sm:pb-10 sm:pt-10">
                  {/* Subtle background detail */}
                  <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#eee8ff]/70 blur-3xl" />

                  <div className="pointer-events-none absolute -bottom-24 -left-20 size-64 rounded-full bg-[#f0edff] blur-3xl" />

                  {/* Preview header */}
                  <div className="relative z-10 mb-7 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                        Inside the app
                      </p>
                      <h3 className="mt-1 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                        Your personal dashboard
                      </h3>
                    </div>

                    <div className="rounded-full border border-[#e9e3f2] bg-white px-3 py-1.5 text-[10px] font-semibold text-foreground-secondary">
                      Android app
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="relative z-10 mx-auto w-full max-w-[310px]">
                    <PhoneShowcase />
                  </div>

                  {/* Bottom product note */}
                  <div className="relative z-10 mx-auto mt-7 flex max-w-[310px] items-center justify-between gap-3 border-t border-[#eae5f0] pt-5">
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        One connected experience
                      </p>
                      <p className="mt-1 text-[10px] text-foreground-muted">
                        Designed around your everyday life
                      </p>
                    </div>

                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm ring-1 ring-[#eeeaf5]">
                      <Smartphone size={18} />
                    </div>
                  </div>
                </div>

                {/* Small caption */}
                <p className="mt-4 text-center text-[11px] text-foreground-muted">
                  A closer look at the MyLife Android experience
                </p>
              </div>
            </Reveal>

            {/* RIGHT: PRODUCT INFORMATION */}

            <div className="order-1 lg:order-2">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
                    Meet your personal assistant
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="mt-6 max-w-[600px] text-[clamp(2.35rem,4.5vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.055em] text-foreground">
                  Everything important,
                  <br />
                  <span className="gradient-text">in one place.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-[520px] text-base leading-8 text-foreground-secondary sm:text-lg">
                  Your day involves more than a to-do list. MyLife brings
                  together the tools you use to plan, manage, track, and
                  remember the important parts of your life — in one
                  thoughtfully designed Android application.
                </p>
              </Reveal>

              {/* Feature benefits */}

              <div className="mt-10 space-y-3">
                <Reveal delay={0.25}>
                  <div className="group flex gap-4 rounded-2xl border border-transparent p-4 transition-colors duration-200 hover:border-[#eeeaf5] hover:bg-[#fcfbff] sm:p-5">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#f1edff] text-brand">
                      <Smartphone size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-foreground sm:text-base">
                        A focused everyday experience
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-foreground-secondary">
                        Manage your daily activities through a clean and
                        thoughtfully organized Android interface.
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.3}>
                  <div className="group flex gap-4 rounded-2xl border border-transparent p-4 transition-colors duration-200 hover:border-[#eeeaf5] hover:bg-[#fcfbff] sm:p-5">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#edf4ff] text-blue-600">
                      <ShieldCheck size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-foreground sm:text-base">
                        Your personal information together
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-foreground-secondary">
                        Access your tasks, notes, financial records, and
                        documents through your personal account.
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.35}>
                  <div className="group flex gap-4 rounded-2xl border border-transparent p-4 transition-colors duration-200 hover:border-[#eeeaf5] hover:bg-[#fcfbff] sm:p-5">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#edf8f2] text-emerald-600">
                      <Zap size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-foreground sm:text-base">
                        Different tools, one workspace
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-foreground-secondary">
                        Bring tasks, reminders, calendar events, goals, habits,
                        and finances into one organized experience.
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Feature categories */}

              <Reveal delay={0.4}>
                <div className="mt-8 border-t border-[#eeeaf5] pt-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground-muted">
                    Explore what you can manage
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      "Tasks",
                      "Reminders",
                      "Calendar",
                      "Finance",
                      "Goals",
                      "Habits",
                      "Notes",
                      "Journal",
                      "Documents",
                    ].map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-[#eae5f1] bg-white px-3 py-1.5 text-[11px] font-medium text-foreground-secondary transition-colors hover:border-brand/40 hover:bg-[#f7f4ff] hover:text-brand"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* CTA */}

              <Reveal delay={0.45}>
                <div className="mt-8 flex flex-col gap-4 min-[430px]:flex-row min-[430px]:items-center">
                  <Link
                    href="/features"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "gap-2 shadow-[0_7px_20px_rgba(118,84,232,0.17)]",
                    )}
                  >
                    Explore all features
                    <ArrowRight size={17} />
                  </Link>

                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground-secondary transition-colors hover:text-brand"
                  >
                    Discover MyLife
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: FEATURE HIGHLIGHTS
      ========================================== */}

      <FeatureHighlights />

      {/* ==========================================
          SECTION 4: PRODUCTIVITY OVERVIEW
      ========================================== */}

      <ProductivityOverview />

      {/* ==========================================
          SECTION 5: HOW MYLIFE WORKS
      ========================================== */}

      <HowItWorks />

      {/* ==========================================
          SECTION 6: APP SCREENSHOTS
      ========================================== */}

      {/* <AppScreenshots /> */}

      {/* ==========================================
          SECTION 7: TECHNOLOGY HIGHLIGHTS
      ========================================== */}

      <TechnologyHighlights />

      {/* ==========================================
          SECTION 8: DEVELOPER INTRODUCTION
      ========================================== */}

      <DeveloperIntro />

      {/* ==========================================
          SECTION 9: ROADMAP PREVIEW
      ========================================== */}

      <RoadmapPreview />

      {/* ==========================================
          SECTION 10: FAQ PREVIEW
      ========================================== */}

      <FAQPreview />

      {/* ==========================================
          SECTION 11: FINAL CALL TO ACTION
      ========================================== */}

      <FinalCTA />
    </>
  );
}
