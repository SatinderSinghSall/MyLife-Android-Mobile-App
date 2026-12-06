import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookHeart,
  CalendarDays,
  FolderLock,
  LayoutDashboard,
  ListChecks,
  NotebookPen,
  Repeat,
  Target,
  Wallet,
  BellRing,
  type LucideIcon,
} from "lucide-react";

import { features } from "@/data/features";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const featureIcons: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  tasks: ListChecks,
  reminders: BellRing,
  calendar: CalendarDays,
  finance: Wallet,
  goals: Target,
  habits: Repeat,
  notes: NotebookPen,
  journal: BookHeart,
  documents: FolderLock,
};

const accentStyles: Record<string, string> = {
  violet: "bg-violet-50 text-violet-700",
  blue: "bg-blue-50 text-blue-700",
  orange: "bg-orange-50 text-orange-700",
  pink: "bg-pink-50 text-pink-700",
  green: "bg-emerald-50 text-emerald-700",
  purple: "bg-purple-50 text-purple-700",
  teal: "bg-teal-50 text-teal-700",
  yellow: "bg-amber-50 text-amber-700",
  rose: "bg-rose-50 text-rose-700",
  indigo: "bg-indigo-50 text-indigo-700",
};

export function FeatureHighlights() {
  return (
    <section className="relative overflow-hidden bg-[#faf9fd] py-20 sm:py-24 lg:py-28">
      <div className="container">
        {/* Section heading */}
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="THE MYLIFE WORKSPACE"
              title={
                <>
                  One place for your
                  <br className="hidden sm:block" />
                  <span className="gradient-text">whole everyday life.</span>
                </>
              }
              description="Ten connected modules to help you plan your day, manage your responsibilities, keep track of your finances, and make progress on what matters."
            />
          </div>
        </Reveal>

        {/* Feature grid */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-16 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {features.map((feature, index) => {
            const Icon = featureIcons[feature.slug] ?? LayoutDashboard;
            const accent = accentStyles[feature.accent] ?? accentStyles.violet;

            return (
              <Reveal
                key={feature.slug}
                delay={Math.min(index * 0.035, 0.2)}
                className="h-full"
              >
                <Link
                  href={feature.href}
                  className="group block h-full rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
                >
                  <article className="relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-[20px] border border-[#ebe7f1] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#dcd2f5] hover:shadow-[0_16px_40px_rgba(46,34,78,0.07)] sm:p-6">
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex size-12 items-center justify-center rounded-[15px] ${accent} transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon size={22} strokeWidth={1.9} />
                      </div>

                      <span className="pt-1 text-[10px] font-semibold tabular-nums tracking-[0.12em] text-[#aaa4b3]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="mt-7">
                      <h3 className="text-[15px] font-bold tracking-[-0.02em] text-[#292533] transition-colors group-hover:text-brand sm:text-base">
                        {feature.title}
                      </h3>

                      <p className="mt-2 text-[13px] leading-[1.75] text-[#777182]">
                        {feature.shortDescription}
                      </p>
                    </div>

                    {/* Bottom link */}
                    <div className="mt-auto flex items-center justify-between border-t border-[#f0edf4] pt-4 mt-6">
                      <span className="text-[11px] font-semibold text-[#777182] transition-colors group-hover:text-brand">
                        Explore module
                      </span>

                      <span className="flex size-8 items-center justify-center rounded-full border border-[#eeeaf3] text-[#777182] transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </article>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom section */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col gap-6 rounded-[22px] border border-[#eae5f1] bg-white px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:mt-14">
            <div className="max-w-xl">
              <p className="text-sm font-bold text-foreground">
                One personal workspace. Ten useful modules.
              </p>

              <p className="mt-1.5 text-sm leading-6 text-foreground-secondary">
                Explore how each part of MyLife helps bring more clarity and
                structure to your everyday routine.
              </p>
            </div>

            <Link
              href="/features"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_5px_16px_rgba(118,84,232,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark sm:self-center"
            >
              View all features
              <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
