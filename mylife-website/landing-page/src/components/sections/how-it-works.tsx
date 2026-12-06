import {
  UserRoundPlus,
  LayoutDashboard,
  TrendingUp,
  ArrowRight,
  Check,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    number: "01",
    icon: UserRoundPlus,
    title: "Create your account",
    description:
      "Sign up with your email address, verify your account, and create your personal MyLife workspace.",
    detail: "A simple account setup",
  },
  {
    number: "02",
    icon: LayoutDashboard,
    title: "Organize your life",
    description:
      "Add your tasks, reminders, events, finances, goals, habits, notes, and important documents.",
    detail: "Your tools, all together",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Track your progress",
    description:
      "Use your dashboard and individual modules to review your activities and keep moving forward.",
    detail: "Progress at a glance",
  },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#faf9fd] py-20 sm:py-24 lg:py-28">
      <div className="container">
        {/* Section heading */}
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="SIMPLE BY DESIGN"
              title={
                <>
                  A better routine starts
                  <br className="hidden sm:block" />
                  <span className="gradient-text">
                    with three simple steps.
                  </span>
                </>
              }
              description="Getting organized doesn't have to be complicated. Set up MyLife, bring your everyday essentials together, and start making progress."
            />
          </div>
        </Reveal>

        {/* Steps */}
        <div className="relative mx-auto mt-14 max-w-6xl lg:mt-20">
          {/* Desktop connector */}
          <div className="pointer-events-none absolute left-[16.666%] right-[16.666%] top-[39px] hidden border-t border-dashed border-[#d8cafa] md:block" />

          <div className="grid gap-5 md:grid-cols-3 md:gap-5 lg:gap-7">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal
                  key={step.number}
                  delay={index * 0.1}
                  className="relative h-full"
                >
                  <article className="group relative flex h-full flex-col rounded-[22px] border border-[#ebe7f1] bg-white px-5 pb-6 pt-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#dcd2f5] hover:shadow-[0_16px_40px_rgba(46,34,78,0.07)] sm:px-6 sm:pb-7 sm:pt-6">
                    {/* Step icon and number */}
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex size-[58px] items-center justify-center rounded-[18px] border border-[#e9e2f6] bg-[#f6f2ff] text-brand transition-colors duration-300 group-hover:border-brand/20 group-hover:bg-[#eee8ff]">
                        <Icon size={25} strokeWidth={1.8} />
                      </div>

                      <span className="text-[30px] font-bold tracking-[-0.06em] text-[#eeeaf4] transition-colors duration-300 group-hover:text-[#ddd2fa]">
                        {step.number}
                      </span>
                    </div>

                    {/* Step label */}
                    <div className="mt-7">
                      <div className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-brand" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                          Step {step.number}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold tracking-[-0.03em] text-foreground sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 min-h-[76px] text-sm leading-7 text-foreground-secondary">
                        {step.description}
                      </p>
                    </div>

                    {/* Bottom detail */}
                    <div className="mt-6 flex items-center gap-2 border-t border-[#f0edf4] pt-4">
                      <span className="flex size-5 items-center justify-center rounded-full bg-[#edf8f2] text-emerald-600">
                        <Check size={12} strokeWidth={2.5} />
                      </span>

                      <span className="text-xs font-semibold text-[#777182]">
                        {step.detail}
                      </span>
                    </div>

                    {/* Mobile connector */}
                    {index !== steps.length - 1 && (
                      <div className="pointer-events-none absolute -bottom-[23px] left-1/2 z-10 flex -translate-x-1/2 items-center justify-center md:hidden">
                        <div className="h-[22px] border-l border-dashed border-[#d8cafa]" />
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Closing note */}
        <Reveal delay={0.25}>
          <div className="mx-auto mt-9 flex max-w-6xl flex-col gap-5 rounded-[20px] border border-[#e9e3f1] bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f2edff] text-brand">
                <Check size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-foreground">
                  That's all it takes to get started.
                </p>

                <p className="mt-1 text-xs leading-6 text-foreground-secondary sm:text-sm">
                  Build your workspace at your own pace and make MyLife part of
                  your everyday routine.
                </p>
              </div>
            </div>

            <a
              href="/features"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-[#e8e1f1] bg-white px-4 py-2.5 text-sm font-semibold text-brand transition-colors hover:border-brand/40 hover:bg-[#f8f5ff] sm:self-center"
            >
              Explore features
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
