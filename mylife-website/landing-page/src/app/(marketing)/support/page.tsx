import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bug,
  Check,
  ChevronRight,
  CircleHelp,
  FileText,
  Lightbulb,
  LockKeyhole,
  Mail,
  MessageCircle,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const supportOptions = [
  {
    number: "01",
    icon: BookOpen,
    title: "Help Centre",
    description:
      "Explore helpful guides and learn how to get the most out of MyLife.",
    link: "/help",
    linkText: "Explore help",
  },
  {
    number: "02",
    icon: CircleHelp,
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about features, accounts and using the app.",
    link: "/faq",
    linkText: "Browse questions",
  },
  {
    number: "03",
    icon: Bug,
    title: "Report an Issue",
    description:
      "Let us know when something is not working as expected in MyLife.",
    link: "/report-issue",
    linkText: "Report a problem",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Share Feedback",
    description:
      "Share your experience, suggest improvements and contribute ideas.",
    link: "/feedback",
    linkText: "Share feedback",
  },
  {
    number: "05",
    icon: Mail,
    title: "Contact",
    description:
      "Find the appropriate contact option for general questions and enquiries.",
    link: "/contact",
    linkText: "Get in touch",
  },
  {
    number: "06",
    icon: FileText,
    title: "Privacy & Data",
    description:
      "Find information about privacy, personal information and data options.",
    link: "/privacy-policy",
    linkText: "View information",
  },
];

const preparationSteps = [
  "Check whether your question is already covered in the Help Centre.",
  "Search the FAQs for an existing answer.",
  "Include the affected feature and clear steps when reporting a technical issue.",
  "Keep passwords, OTPs, authentication tokens and private document contents out of support requests.",
];

export default function SupportPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative border-b border-border bg-white">
        <div className="container section-padding">
          <div className="grid items-center gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-soft px-3.5 py-2 text-xs font-semibold tracking-wide text-brand">
                <MessageCircle size={14} />
                MYLIFE SUPPORT CENTRE
              </div>

              <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.65rem]">
                A little help can make your day{" "}
                <span className="gradient-text">a lot easier.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-foreground-secondary sm:text-lg">
                Whether you have a question, need help with a feature or want to
                share an idea, find the right place to get started.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/help"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
                >
                  Visit Help Centre
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-brand/40 hover:text-brand"
                >
                  Contact
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground-secondary">
                <span className="inline-flex items-center gap-2">
                  <Check size={15} className="text-brand" />
                  Helpful resources
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check size={15} className="text-brand" />
                  Feature guidance
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check size={15} className="text-brand" />
                  Feedback options
                </span>
              </div>
            </div>

            {/* Support panel */}
            <div className="relative mx-auto w-full max-w-[470px]">
              <div className="absolute -inset-5 rounded-[2rem] bg-brand/[0.035]" />

              <div className="relative overflow-hidden rounded-3xl border border-border bg-white shadow-[0_20px_70px_-35px_rgba(40,25,90,0.22)]">
                <div className="border-b border-border px-6 py-5 sm:px-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                        Support overview
                      </p>
                      <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                        Where would you like to start?
                      </h2>
                    </div>

                    <div className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <MessageSquare size={21} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 p-4 sm:p-5">
                  <Link
                    href="/help"
                    className="group flex items-center gap-4 rounded-2xl p-4 transition hover:bg-brand-soft/60"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <BookOpen size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">
                        Learn how MyLife works
                      </p>
                      <p className="mt-1 text-sm text-foreground-secondary">
                        Browse guides and resources
                      </p>
                    </div>
                    <ChevronRight
                      size={18}
                      className="text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
                    />
                  </Link>

                  <div className="mx-4 border-t border-border" />

                  <Link
                    href="/faq"
                    className="group flex items-center gap-4 rounded-2xl p-4 transition hover:bg-brand-soft/60"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <Search size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">
                        Find a quick answer
                      </p>
                      <p className="mt-1 text-sm text-foreground-secondary">
                        Search common questions
                      </p>
                    </div>
                    <ChevronRight
                      size={18}
                      className="text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
                    />
                  </Link>

                  <div className="mx-4 border-t border-border" />

                  <Link
                    href="/report-issue"
                    className="group flex items-center gap-4 rounded-2xl p-4 transition hover:bg-brand-soft/60"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <Bug size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">
                        Something isn't working?
                      </p>
                      <p className="mt-1 text-sm text-foreground-secondary">
                        Submit an issue report
                      </p>
                    </div>
                    <ChevronRight
                      size={18}
                      className="text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
                    />
                  </Link>
                </div>

                <div className="border-t border-border bg-background px-6 py-4 sm:px-7">
                  <p className="text-center text-xs leading-6 text-foreground-secondary">
                    Choose a resource to find the most relevant information.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-lg shadow-black/[0.04] sm:flex">
                <div className="flex size-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Your privacy matters
                  </p>
                  <p className="text-xs text-foreground-secondary">
                    Keep sensitive information private
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resource directory */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                Support directory
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Find the right kind of help.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-foreground-secondary sm:text-base">
                Explore the available MyLife resources, from getting started to
                reporting a problem or sharing an idea.
              </p>
            </div>

            <Link
              href="/help"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3"
            >
              View all help resources
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supportOptions.map((option) => {
              const Icon = option.icon;

              return (
                <article
                  key={option.number}
                  className="group relative flex min-h-[245px] flex-col overflow-hidden rounded-2xl border border-border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_16px_40px_-25px_rgba(70,45,150,0.25)] sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Icon size={21} strokeWidth={1.8} />
                    </div>

                    <span className="text-xs font-semibold tracking-widest text-foreground-muted">
                      {option.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                    {option.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-7 text-foreground-secondary">
                    {option.description}
                  </p>

                  <Link
                    href={option.link}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"
                  >
                    {option.linkText}
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Assistance process */}
      <section className="section-padding border-y border-border bg-white">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                Before you reach out
              </p>

              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                Make your support request more useful.
              </h2>

              <p className="mt-5 text-sm leading-8 text-foreground-secondary sm:text-base">
                A little context goes a long way. Before submitting a request,
                take a moment to check these points so your question or issue is
                easier to understand.
              </p>

              <Link
                href="/faq"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
              >
                Visit frequently asked questions
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
              <div className="flex items-center gap-3 border-b border-border pb-5">
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Check size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    A helpful checklist
                  </h3>
                  <p className="mt-1 text-xs text-foreground-secondary">
                    Things to consider before submitting
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-5">
                {preparationSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-brand/20 bg-white text-xs font-semibold text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="pt-0.5 text-sm leading-7 text-foreground-secondary">
                      {step}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy section */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <ShieldCheck size={23} />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Privacy & account safety
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Keep your personal information protected.
            </h2>

            <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
              Your support requests should never contain passwords, email
              verification codes, authentication tokens or private document
              contents.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
            <Link
              href="/privacy-policy"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-5 transition hover:border-brand/30 hover:shadow-md"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <ShieldCheck size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-foreground">Privacy Policy</p>
                <p className="mt-1 text-xs text-foreground-secondary">
                  Privacy-related information
                </p>
              </div>
              <ArrowRight
                size={17}
                className="text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
              />
            </Link>

            <Link
              href="/data-deletion"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-5 transition hover:border-brand/30 hover:shadow-md"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <LockKeyhole size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-foreground">Data Deletion</p>
                <p className="mt-1 text-xs text-foreground-secondary">
                  Account and data information
                </p>
              </div>
              <ArrowRight
                size={17}
                className="text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-[#211744] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full border border-white/[0.08]" />
            <div className="pointer-events-none absolute bottom-0 right-24 h-52 w-52 translate-y-1/2 rounded-full border border-white/[0.08]" />

            <div className="relative flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
                  <Sparkles size={15} />
                  Need another direction?
                </div>

                <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                  Let's find the right way forward.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Visit the contact page for general enquiries and other
                  questions about MyLife.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#211744] transition hover:bg-white/90"
              >
                Go to Contact
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
