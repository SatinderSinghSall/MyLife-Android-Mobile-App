import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Smartphone,
  Terminal,
  Globe,
  Layers3,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const focusAreas = [
  { label: "Android", icon: Smartphone },
  { label: "Backend", icon: Terminal },
  { label: "Web development", icon: Globe },
];

export function DeveloperIntro() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Developer profile */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="mx-auto w-full max-w-[470px]">
              {/* Profile panel */}
              <div className="relative overflow-hidden rounded-[26px] border border-[#eae5f1] bg-[#faf9fd] p-5 sm:p-7">
                {/* Top label */}
                <div className="flex items-center justify-between border-b border-[#eae5f1] pb-5">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#777182]">
                      Project creator
                    </span>
                  </div>

                  <span className="text-[10px] font-semibold text-[#a19aaa]">
                    MYLIFE
                  </span>
                </div>

                {/* Identity */}
                <div className="py-9 sm:py-11">
                  <div className="flex items-center gap-5 sm:gap-6">
                    <div className="flex size-[92px] shrink-0 items-center justify-center rounded-[25px] bg-[#7654e8] text-[32px] font-bold tracking-[-0.07em] text-white shadow-[0_12px_28px_rgba(118,84,232,0.20)] sm:size-[112px] sm:text-[38px]">
                      SS
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand">
                        THE PERSON BEHIND MYLIFE
                      </p>

                      <h3 className="mt-2 text-xl font-bold leading-tight tracking-[-0.04em] text-foreground sm:text-2xl">
                        Satinder Singh Sall
                      </h3>

                      <p className="mt-2 text-sm text-foreground-secondary">
                        Creator of MyLife
                      </p>
                    </div>
                  </div>

                  <p className="mt-8 max-w-sm text-sm leading-7 text-[#706a7c]">
                    Building a personal productivity application by bringing
                    mobile development, backend engineering, and web
                    technologies together.
                  </p>
                </div>

                {/* Areas of focus */}
                <div className="border-t border-[#eae5f1] pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9992a3]">
                    Development focus
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {focusAreas.map((area) => {
                      const Icon = area.icon;

                      return (
                        <span
                          key={area.label}
                          className="inline-flex items-center gap-2 rounded-full border border-[#e8e3ee] bg-white px-3 py-2 text-[11px] font-semibold text-[#575164]"
                        >
                          <Icon size={14} className="text-brand" />
                          {area.label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom identity strip */}
                <div className="mt-6 flex items-center justify-between gap-3 rounded-[15px] bg-white px-4 py-3.5 ring-1 ring-[#eeeaf3]">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-[#f1edff] text-brand">
                      <Layers3 size={16} />
                    </div>

                    <div>
                      <p className="text-[11px] font-bold text-foreground">
                        MyLife project
                      </p>
                      <p className="mt-0.5 text-[9px] text-foreground-muted">
                        An evolving personal workspace
                      </p>
                    </div>
                  </div>

                  <Code2 size={18} className="shrink-0 text-[#aaa3b3]" />
                </div>
              </div>

              <p className="mt-4 text-center text-[11px] text-foreground-muted">
                Designed and developed as an independent product project
              </p>
            </div>
          </Reveal>

          {/* Developer introduction */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  The person behind MyLife
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-6 max-w-[620px] text-[clamp(2.3rem,4.5vw,3.65rem)] font-bold leading-[1.1] tracking-[-0.055em] text-foreground">
                An idea to make
                <br className="hidden sm:block" />
                everyday life
                <br className="hidden sm:block" />
                <span className="gradient-text">easier to organize.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[560px] text-base leading-8 text-foreground-secondary sm:text-lg">
                Hi, I&apos;m Satinder Singh Sall, the creator of MyLife. I
                started this project with an idea: bring the everyday tools
                people use to organize their lives into one convenient
                application.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="mt-4 max-w-[560px] text-sm leading-7 text-foreground-secondary sm:text-base">
                From designing the Android experience to building the backend
                services and website, MyLife is an ongoing exploration of
                full-stack product development and practical personal
                productivity.
              </p>
            </Reveal>

            {/* Project approach */}
            <Reveal delay={0.3}>
              <div className="mt-8 grid gap-3 border-y border-[#eeeaf5] py-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#f1edff] text-brand">
                    <Smartphone size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Product development
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-foreground-secondary">
                      Building a connected Android application.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#edf4ff] text-blue-600">
                    <Code2 size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Full-stack engineering
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-foreground-secondary">
                      Working across application and web technologies.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Actions */}
            <Reveal delay={0.35}>
              <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row min-[430px]:items-center">
                <Link
                  href="/developer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "gap-2 shadow-[0_7px_20px_rgba(118,84,232,0.16)]",
                  )}
                >
                  About the developer
                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  href="/project"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e8e1f1] bg-white px-5 py-3 text-sm font-semibold text-foreground-secondary transition-colors hover:border-brand/40 hover:bg-[#f8f5ff] hover:text-brand"
                >
                  Explore the project
                  <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
