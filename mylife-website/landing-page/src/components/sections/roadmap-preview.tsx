import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Smartphone,
  Layers3,
  Rocket,
  CheckCircle2,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const roadmapItems = [
  {
    number: "01",
    title: "Android application",
    description:
      "Develop the core personal assistant experience and its everyday productivity modules.",
    icon: Smartphone,
    label: "Mobile development",
    status: "Core development",
    color: "bg-[#f1edff] text-[#7654e8]",
    statusColor: "text-emerald-700 bg-emerald-50",
  },
  {
    number: "02",
    title: "Backend & cloud services",
    description:
      "Build application APIs, authentication, database operations, and supporting services.",
    icon: Layers3,
    label: "Backend engineering",
    status: "Core development",
    color: "bg-[#edf4ff] text-[#3678d8]",
    statusColor: "text-emerald-700 bg-emerald-50",
  },
  {
    number: "03",
    title: "MyLife website",
    description:
      "Create the product website, feature information, documentation, and support resources.",
    icon: Globe,
    label: "Web development",
    status: "In progress",
    color: "bg-[#edf8f2] text-[#16865c]",
    statusColor: "text-blue-700 bg-blue-50",
  },
  {
    number: "04",
    title: "Public launch",
    description:
      "Prepare release materials, complete quality checks, and work toward public availability.",
    icon: Rocket,
    label: "Release preparation",
    status: "Upcoming",
    color: "bg-[#fff4e9] text-[#c47a27]",
    statusColor: "text-amber-700 bg-amber-50",
  },
];

export function RoadmapPreview() {
  return (
    <section className="relative overflow-hidden bg-[#faf9fd] py-20 sm:py-24 lg:py-28">
      <div className="container">
        {/* Section heading */}
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="THE JOURNEY OF MYLIFE"
              title={
                <>
                  Built step by step.
                  <br className="hidden sm:block" />
                  <span className="gradient-text">Moving forward.</span>
                </>
              }
              description="MyLife is an evolving product. Explore the key areas of development, from the Android experience and backend services to the website and eventual public launch."
            />
          </div>
        </Reveal>

        {/* Roadmap timeline */}
        <div className="relative mx-auto mt-14 max-w-6xl lg:mt-16">
          {/* Desktop connector */}
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[29px] hidden border-t border-dashed border-[#d9cef2] lg:block" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {roadmapItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.number}
                  delay={Math.min(index * 0.07, 0.2)}
                  className="h-full"
                >
                  <article className="group relative flex h-full min-h-[290px] flex-col rounded-[22px] border border-[#eae6f0] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#dcd2f5] hover:shadow-[0_16px_40px_rgba(46,34,78,0.07)] sm:p-6">
                    {/* Milestone header */}
                    <div className="relative z-10 flex items-center justify-between">
                      <div
                        className={`flex size-[54px] items-center justify-center rounded-[16px] ${item.color} transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon size={24} strokeWidth={1.8} />
                      </div>

                      <span className="text-[29px] font-bold tracking-[-0.06em] text-[#eeeaf4] transition-colors group-hover:text-[#ddd2fa]">
                        {item.number}
                      </span>
                    </div>

                    {/* Milestone information */}
                    <div className="mt-7">
                      <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-brand">
                        {item.label}
                      </p>

                      <h3 className="mt-2 text-base font-bold tracking-[-0.025em] text-foreground sm:text-lg">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-foreground-secondary">
                        {item.description}
                      </p>
                    </div>

                    {/* Status */}
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#f0edf4] pt-5 mt-6">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-semibold ${item.statusColor}`}
                      >
                        {item.status === "Core development" && (
                          <CheckCircle2 size={12} />
                        )}
                        {item.status}
                      </span>

                      <span className="text-[10px] font-medium text-[#aaa4b3]">
                        Stage {item.number}
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Roadmap closing panel */}
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-col gap-5 rounded-[22px] border border-[#e9e3f1] bg-white px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:mt-12">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-foreground">
                Every milestone moves MyLife forward.
              </p>

              <p className="mt-1.5 text-sm leading-7 text-foreground-secondary">
                Follow the development journey, explore completed work, and see
                what is planned for the next stages.
              </p>
            </div>

            <Link
              href="/roadmap"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "shrink-0 gap-2 self-start border-[#e8e1f1] sm:self-center",
              )}
            >
              Explore full roadmap
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
