import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  FileText,
  ListTodo,
  NotebookPen,
  Target,
  Wallet,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const productivityAreas = [
  {
    number: "01",
    icon: ListTodo,
    title: "Plan your day",
    description:
      "Bring tasks, priorities, and everyday responsibilities into a clear daily plan.",
    color: "bg-[#f1edff] text-[#7654e8]",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Make time for what matters",
    description:
      "Keep appointments, calendar events, and important reminders organized.",
    color: "bg-[#edf4ff] text-[#3678d8]",
  },
  {
    number: "03",
    icon: Wallet,
    title: "Stay aware of your finances",
    description:
      "Record income and expenses and understand your financial activity.",
    color: "bg-[#edf8f2] text-[#16865c]",
  },
  {
    number: "04",
    icon: Target,
    title: "Move towards your goals",
    description:
      "Follow your personal goals and build habits through consistent progress.",
    color: "bg-[#fff4e9] text-[#c47a27]",
  },
  {
    number: "05",
    icon: NotebookPen,
    title: "Keep your thoughts close",
    description:
      "Capture ideas, useful notes, and personal journal entries in one place.",
    color: "bg-[#fff0f4] text-[#cf557c]",
  },
  {
    number: "06",
    icon: FileText,
    title: "Keep documents organized",
    description:
      "Store and access important personal document records through your account.",
    color: "bg-[#edf0ff] text-[#5969ca]",
  },
];

export function ProductivityOverview() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="container">
        {/* Section heading */}
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="YOUR EVERYDAY LIFE, CONNECTED"
              title={
                <>
                  Make room for what
                  <br className="hidden sm:block" />
                  <span className="gradient-text">matters most.</span>
                </>
              }
              description="From daily planning to personal finances, MyLife brings essential areas of your life into one organized experience — helping you spend less time managing apps and more time focusing on your priorities."
            />
          </div>
        </Reveal>

        {/* Productivity cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3">
          {productivityAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <Reveal
                key={area.number}
                delay={Math.min(index * 0.045, 0.2)}
                className="h-full"
              >
                <article className="group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-[22px] border border-[#ebe7f1] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#dcd2f5] hover:shadow-[0_16px_40px_rgba(46,34,78,0.07)] sm:min-h-[245px] sm:p-6">
                  {/* Card top row */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex size-12 items-center justify-center rounded-[15px] ${area.color} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={22} strokeWidth={1.9} />
                    </div>

                    <span className="text-[11px] font-semibold tabular-nums tracking-[0.12em] text-[#aaa4b3]">
                      {area.number}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="mt-7">
                    <h3 className="text-base font-bold tracking-[-0.025em] text-[#292533] sm:text-[17px]">
                      {area.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-7 text-[#777182] sm:text-sm">
                      {area.description}
                    </p>
                  </div>

                  {/* Bottom indicator */}
                  <div className="mt-auto flex items-center justify-between border-t border-[#f0edf4] pt-4 mt-6">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#777182]">
                      <CheckCircle2 size={14} className="text-emerald-600" />
                      Part of MyLife
                    </span>

                    <span className="flex size-8 items-center justify-center rounded-full border border-[#eeeaf3] text-[#888293] transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Closing statement */}
        <Reveal delay={0.2}>
          <div className="relative mt-10 overflow-hidden rounded-[24px] border border-[#e8e1f3] bg-[#f8f6fc] px-6 py-9 sm:mt-14 sm:px-10 sm:py-11 lg:px-14">
            <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand">
                  A more organized everyday
                </p>

                <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.04em] text-foreground sm:text-3xl">
                  Your life has many parts.
                  <br className="hidden sm:block" />
                  <span className="gradient-text">Give them one place.</span>
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-foreground-secondary sm:text-base">
                  Bring your plans, progress, finances, and personal information
                  together with a workspace designed around your everyday life.
                </p>
              </div>

              <a
                href="/features"
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(118,84,232,0.17)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark sm:self-center"
              >
                Explore MyLife
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
