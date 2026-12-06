import {
  Smartphone,
  Server,
  Database,
  Globe,
  Cloud,
  Code2,
  ArrowUpRight,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const technologies = [
  {
    name: "Kotlin",
    category: "Android development",
    description:
      "The programming language powering the MyLife Android application.",
    icon: Smartphone,
    color: "bg-[#f1edff] text-[#7654e8]",
    number: "01",
  },
  {
    name: "Jetpack Compose",
    category: "Android interface",
    description:
      "Modern declarative UI development for the Android experience.",
    icon: Code2,
    color: "bg-[#edf4ff] text-[#3678d8]",
    number: "02",
  },
  {
    name: "Node.js & Express",
    category: "Backend services",
    description:
      "The JavaScript backend responsible for application APIs and services.",
    icon: Server,
    color: "bg-[#edf8f2] text-[#16865c]",
    number: "03",
  },
  {
    name: "MongoDB",
    category: "Database",
    description: "Database technology used to store application data.",
    icon: Database,
    color: "bg-[#eef8ef] text-[#23834a]",
    number: "04",
  },
  {
    name: "Next.js & TypeScript",
    category: "Website",
    description:
      "The foundation of the MyLife website and its reusable components.",
    icon: Globe,
    color: "bg-[#edf0ff] text-[#5969ca]",
    number: "05",
  },
  {
    name: "Vercel",
    category: "Deployment",
    description: "Hosting platform used for deploying the web projects.",
    icon: Cloud,
    color: "bg-[#f1f0f3] text-[#393542]",
    number: "06",
  },
];

export function TechnologyHighlights() {
  return (
    <section className="relative overflow-hidden bg-[#faf9fd] py-20 sm:py-24 lg:py-28">
      <div className="container">
        {/* Heading */}
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="THE TECHNOLOGY BEHIND MYLIFE"
              title={
                <>
                  Built on a modern
                  <br className="hidden sm:block" />
                  <span className="gradient-text">technology foundation.</span>
                </>
              }
              description="A combination of Android development, backend engineering, database technology, and modern web tools brings the MyLife experience together."
            />
          </div>
        </Reveal>

        {/* Technology overview */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 rounded-[20px] border border-[#eae5f1] bg-white p-4 sm:grid-cols-4 sm:gap-0 sm:p-5">
            {[
              { label: "Mobile", value: "Android" },
              { label: "Backend", value: "JavaScript" },
              { label: "Database", value: "MongoDB" },
              { label: "Website", value: "Next.js" },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`px-3 py-2 sm:px-5 ${
                  index !== 0 ? "sm:border-l sm:border-[#eeeaf3]" : ""
                }`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9992a3]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-bold text-foreground sm:text-base">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Technology cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {technologies.map((technology, index) => {
            const Icon = technology.icon;

            return (
              <Reveal
                key={technology.name}
                delay={Math.min(index * 0.05, 0.2)}
                className="h-full"
              >
                <article className="group flex h-full min-h-[225px] flex-col rounded-[21px] border border-[#eae6f0] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#dcd2f5] hover:shadow-[0_16px_40px_rgba(46,34,78,0.07)] sm:p-6">
                  {/* Top row */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex size-12 items-center justify-center rounded-[15px] ${technology.color} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={22} strokeWidth={1.9} />
                    </div>

                    <span className="text-[11px] font-semibold tracking-[0.12em] text-[#aaa4b3]">
                      {technology.number}
                    </span>
                  </div>

                  {/* Technology details */}
                  <div className="mt-7">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand">
                      {technology.category}
                    </p>

                    <h3 className="mt-2 text-lg font-bold tracking-[-0.03em] text-foreground">
                      {technology.name}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-foreground-secondary">
                      {technology.description}
                    </p>
                  </div>

                  {/* Bottom line */}
                  <div className="mt-auto flex items-center justify-between border-t border-[#f0edf4] pt-4 mt-6">
                    <span className="text-[11px] font-medium text-[#898394]">
                      Part of the MyLife stack
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="text-[#aaa4b3] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Closing statement */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col gap-4 rounded-[22px] border border-[#e9e3f1] bg-white px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:mt-14">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-foreground">
                Technology working together.
              </p>

              <p className="mt-1.5 text-sm leading-7 text-foreground-secondary">
                From the Android interface to the backend services and website,
                each layer contributes to the MyLife product.
              </p>
            </div>

            <a
              href="/architecture"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-[#e8e1f1] bg-white px-5 py-3 text-sm font-semibold text-brand transition-all duration-200 hover:border-brand/40 hover:bg-[#f8f5ff] sm:self-center"
            >
              Explore architecture
              <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
