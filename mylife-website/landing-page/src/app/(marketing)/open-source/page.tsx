import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  ExternalLink,
  GitBranch,
  Github,
  HeartHandshake,
  Info,
  Lightbulb,
  Mail,
  ShieldCheck,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Open Source & Contributions | MyLife",
  description:
    "Learn about source-code availability, licensing, and future contribution opportunities for the MyLife personal assistant project.",
  alternates: { canonical: "/open-source" },
  openGraph: {
    title: "Open Source & Contributions | MyLife",
    description:
      "Information about the MyLife project's source-code availability and contribution status.",
    type: "website",
  },
};

const principles = [
  {
    number: "01",
    title: "Transparency",
    description:
      "Project information, technical direction, and development updates should be communicated clearly.",
    icon: Info,
  },
  {
    number: "02",
    title: "Responsible licensing",
    description:
      "Source-code reuse and redistribution should be governed by an explicit licence rather than assumptions.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Thoughtful collaboration",
    description:
      "If contribution opportunities are opened, they should have clear guidelines and a defined review process.",
    icon: HeartHandshake,
  },
];

const contributionAreas = [
  {
    title: "Product feedback",
    description:
      "Share suggestions about usability, workflows, and features that could improve the MyLife experience.",
    icon: Lightbulb,
  },
  {
    title: "Technical discussions",
    description:
      "Discuss application architecture, development approaches, and technical improvements.",
    icon: Code2,
  },
  {
    title: "Documentation",
    description:
      "Help make product information and technical explanations clearer and easier to understand.",
    icon: BookOpen,
  },
];

export default function OpenSourcePage() {
  return (
    <main className="overflow-hidden bg-white text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  Open source & community
                </span>
              </div>

              <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Built with care.{" "}
                <span className="text-brand">Open to ideas.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                MyLife is an independently developed personal assistant project.
                This page explains its current source-code availability and how
                people can express interest in future collaboration.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://github.com/SatinderSinghSall"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Visit GitHub profile
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="mailto:satindersinghsall111@gmail.com"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
                >
                  Contact developer
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            {/* Availability panel */}
            <div className="mx-auto w-full max-w-md lg:ml-auto">
              <div className="rounded-2xl border border-border bg-[#faf9ff] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                    Source availability
                  </span>
                  <GitBranch size={19} className="text-brand" />
                </div>

                <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-xl border border-brand/15 bg-white text-brand">
                  <Code2 size={27} />
                </div>

                <h2 className="mt-6 text-2xl font-semibold tracking-tight">
                  Not publicly released as open source
                </h2>

                <p className="mt-4 text-sm leading-7 text-foreground-secondary">
                  An open-source release, public project repository, and
                  contribution licence have not yet been announced for MyLife.
                </p>

                <div className="mt-7 border-t border-border pt-5">
                  <div className="flex items-start gap-3">
                    <Info size={17} className="mt-0.5 shrink-0 text-brand" />
                    <p className="text-xs leading-6 text-foreground-muted">
                      A public developer profile or other public projects do not
                      automatically make the MyLife source code open source.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Current position */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              01 / Current position
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Clear expectations about the code.
            </h2>
          </div>

          <div className="max-w-3xl space-y-6 text-sm leading-8 text-foreground-secondary sm:text-base">
            <p>
              MyLife is being developed as an independent software product. Its
              Android application, backend services, and supporting
              infrastructure form part of an ongoing development project.
            </p>

            <p>
              At this time, there is no confirmed public source-code release or
              published open-source licence for the MyLife application.
              Therefore, the project should not be treated as an open-source
              software distribution.
            </p>

            <p>
              If source-code access or community contributions become available,
              the relevant repository, licence, contribution instructions, and
              project guidelines will be published here.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              02 / Project principles
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              A responsible approach to collaboration.
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground-secondary">
              The principles that will guide any future public development and
              contribution process.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.number}
                  className="rounded-xl border border-border bg-white p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-brand">
                      {principle.number}
                    </span>
                    <Icon size={21} className="text-brand" />
                  </div>

                  <h3 className="mt-8 text-lg font-semibold">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                    {principle.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community involvement */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              03 / Community
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Interested in the project?
            </h2>
            <p className="mt-5 text-sm leading-7 text-foreground-secondary">
              Although a formal open-source contribution programme is not
              currently available, you can still get in touch to discuss MyLife
              and share ideas.
            </p>

            <a
              href="mailto:satindersinghsall111@gmail.com"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Get in touch
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {contributionAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.title}
                  className="grid gap-4 py-6 sm:grid-cols-[48px_1fr]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon size={19} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-foreground-muted">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 text-base font-semibold">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-foreground-secondary">
                      {area.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Licensing */}
      <section className="border-y border-border bg-[#faf9fc]">
        <div className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-white p-6 sm:p-9 lg:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <ShieldCheck size={24} />
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              04 / Licensing & usage
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Source-code permissions matter.
            </h2>

            <p className="mt-5 text-sm leading-8 text-foreground-secondary">
              No open-source licence has been announced for MyLife. The
              availability of code on a website or developer profile does not
              grant permission to copy, modify, redistribute, or use project
              code.
            </p>

            <p className="mt-4 text-sm leading-8 text-foreground-secondary">
              Before any public source release, the project should clearly
              specify the licence, permitted uses, attribution requirements, and
              contribution terms.
            </p>

            <div className="mt-7 flex items-start gap-3 rounded-lg border border-border bg-[#faf9ff] p-4">
              <FileText size={18} className="mt-0.5 shrink-0 text-brand" />
              <p className="text-xs leading-6 text-foreground-secondary">
                Third-party libraries and services used by MyLife remain subject
                to their respective licences and terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Developer links */}
      <section className="container mx-auto px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Developer resources
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Follow the developer's work.
          </h2>
          <p className="mt-4 text-sm leading-7 text-foreground-secondary">
            Explore the public developer profile and other available project
            information.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            href="https://github.com/SatinderSinghSall"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-4 rounded-xl border border-border p-6 transition hover:border-brand/40 sm:p-7"
          >
            <div>
              <div className="flex items-center gap-2">
                <Code2 size={19} className="text-brand" />
                <h3 className="font-semibold">GitHub profile</h3>
              </div>
              <p className="mt-3 text-xs leading-6 text-foreground-secondary">
                Explore the developer's public repositories and work.
              </p>
            </div>
            <ExternalLink
              size={18}
              className="shrink-0 text-foreground-muted transition group-hover:text-brand"
            />
          </a>

          <Link
            href="/developer"
            className="group flex items-center justify-between gap-4 rounded-xl border border-border p-6 transition hover:border-brand/40 sm:p-7"
          >
            <div>
              <div className="flex items-center gap-2">
                <GitBranch size={19} className="text-brand" />
                <h3 className="font-semibold">Developer profile</h3>
              </div>
              <p className="mt-3 text-xs leading-6 text-foreground-secondary">
                Learn more about the developer and selected projects.
              </p>
            </div>
            <ArrowUpRight
              size={18}
              className="shrink-0 text-foreground-muted transition group-hover:text-brand"
            />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-[#faf9ff]">
        <div className="container mx-auto px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <Mail size={23} />
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Stay connected
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Have an idea or want to discuss MyLife?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-foreground-secondary sm:text-base">
            Reach out with product feedback, technical questions, or ideas for
            future collaboration.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:satindersinghsall111@gmail.com"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Contact developer
              <ArrowRight size={16} />
            </a>

            <Link
              href="/project"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
            >
              Explore MyLife
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
