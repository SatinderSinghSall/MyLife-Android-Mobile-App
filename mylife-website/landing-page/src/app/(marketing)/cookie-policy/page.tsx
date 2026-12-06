import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Cookie,
  FileText,
  Info,
  LockKeyhole,
  Settings2,
  ShieldCheck,
} from "lucide-react";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "what-are-cookies", title: "What Are Cookies?" },
  { id: "how-cookies-work", title: "How Cookies May Be Used" },
  { id: "cookie-categories", title: "Types of Cookies" },
  { id: "third-party", title: "Third-Party Technologies" },
  { id: "managing-cookies", title: "Managing Cookies" },
  { id: "retention", title: "Cookie Retention" },
  { id: "policy-changes", title: "Policy Changes" },
  { id: "contact", title: "Contact Us" },
];

function CookieSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-[#ECEAF1] py-9 last:border-0 sm:py-11"
    >
      <div className="flex items-start gap-4 sm:gap-5">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#F0EBFF] text-xs font-bold text-brand">
          {number}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {number}. {title}
          </h2>
          <div className="mt-5 space-y-5 text-sm leading-8 text-foreground-secondary sm:text-[15px]">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-[#F7F7FA]">
      <section className="border-b border-[#EAE6F2] bg-[#F8F6FF]">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl py-10 sm:py-14 lg:py-16">
            <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-foreground-secondary">
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
              <ChevronRight size={14} />
              <span>Legal</span>
              <ChevronRight size={14} />
              <span className="font-medium text-foreground">Cookie Policy</span>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_350px] lg:gap-16">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  <Cookie size={15} />
                  Website Preferences
                </div>

                <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem]">
                  A clearer view of
                  <br />
                  <span className="text-brand">cookies and choices.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                  This policy explains what cookies and similar technologies
                  are, how they may be used on MyLife websites and how you can
                  manage your browser preferences.
                </p>

                <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-sm text-foreground-secondary">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={16} className="text-brand" />
                    Last updated: 06/12/2026
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FileText size={16} className="text-brand" />9 sections
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E9E3F7] bg-white p-6 shadow-sm sm:p-7">
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                  <Settings2 size={23} />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-foreground">
                  Your browser, your preferences
                </h2>
                <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                  Cookie behaviour depends on the technologies enabled on the
                  website and the settings available in your browser.
                </p>
                <div className="mt-6 space-y-4 border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      Understand cookie purposes
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <LockKeyhole size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      Review privacy choices
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Settings2 size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      Manage browser settings
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F7FA]">
        <div className="container section-padding">
          <div className="mx-auto grid max-w-6xl items-start gap-7 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-9">
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-2xl border border-[#E9E7EF] bg-white shadow-sm">
                <div className="border-b border-border px-5 py-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                    Document navigation
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-foreground">
                    On this page
                  </h2>
                  <p className="mt-1 text-xs text-foreground-secondary">
                    Browse cookie information.
                  </p>
                </div>
                <nav aria-label="Cookie policy sections" className="p-3">
                  <ul className="space-y-1">
                    {sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] leading-5 text-foreground-secondary transition hover:bg-[#F0EBFF] hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#F5F4F8] text-[11px] font-semibold text-foreground-muted group-hover:bg-white group-hover:text-brand">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1">
                            {section.title}
                          </span>
                          <ChevronRight
                            size={14}
                            className="shrink-0 opacity-0 group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="border-t border-border bg-[#FCFBFE] p-5">
                  <p className="text-xs leading-6 text-foreground-secondary">
                    Questions about privacy?
                  </p>
                  <Link
                    href="/contact"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Contact MyLife <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
              <div className="mt-4 rounded-2xl border border-[#E9E3F7] bg-[#F0EBFF] p-5">
                <ShieldCheck size={19} className="text-brand" />
                <p className="mt-2 text-sm font-semibold text-foreground">
                  Privacy matters
                </p>
                <p className="mt-2 text-xs leading-6 text-foreground-secondary">
                  Read how MyLife describes the handling of personal
                  information.
                </p>
                <Link
                  href="/privacy-policy"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-brand hover:underline"
                >
                  Privacy Policy <ArrowRight size={14} />
                </Link>
              </div>
            </aside>

            <article className="min-w-0 rounded-2xl border border-[#E9E7EF] bg-white px-5 shadow-sm sm:px-9 lg:px-12">
              <div className="border-b border-border py-7">
                <div className="flex items-start gap-3 rounded-xl border border-[#E9E3F7] bg-[#FAF8FF] p-4 sm:p-5">
                  <Info size={19} className="mt-0.5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Website configuration notice
                    </p>
                    <p className="mt-1 text-sm leading-7 text-foreground-secondary">
                      This is a policy draft. MyLife&apos;s actual cookies,
                      local storage, analytics and consent configuration must be
                      audited before this page is published as a definitive
                      description.
                    </p>
                  </div>
                </div>
              </div>

              <CookieSection id="introduction" number="01" title="Introduction">
                <p>
                  This Cookie Policy explains how cookies and similar
                  technologies may be used on the MyLife website and related
                  online services.
                </p>
                <p>
                  It should be read together with the{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-brand hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  , which describes the broader handling of personal
                  information.
                </p>
              </CookieSection>

              <CookieSection
                id="what-are-cookies"
                number="02"
                title="What Are Cookies?"
              >
                <p>
                  Cookies are small text files that websites may store in a
                  browser or on a device. They can help websites remember
                  settings, maintain sessions and support certain website
                  functions.
                </p>
                <p>
                  Similar technologies may include browser storage, pixels, tags
                  and scripts. These technologies do not all work in the same
                  way and may have different privacy implications.
                </p>
              </CookieSection>

              <CookieSection
                id="how-cookies-work"
                number="03"
                title="How Cookies May Be Used"
              >
                <p>
                  Depending on the website configuration, cookies or similar
                  technologies may be used to:
                </p>
                <ul className="list-disc space-y-2 pl-6 marker:text-brand">
                  <li>Support essential website functionality and security.</li>
                  <li>Remember preferences selected by a visitor.</li>
                  <li>
                    Maintain website or account sessions, where applicable.
                  </li>
                  <li>
                    Understand website performance, if analytics tools are
                    enabled.
                  </li>
                </ul>
                <p>
                  These are possible purposes, not a statement that every
                  category is currently active on MyLife.
                </p>
              </CookieSection>

              <CookieSection
                id="cookie-categories"
                number="04"
                title="Types of Cookies"
              >
                <h3 className="font-semibold text-foreground">
                  Strictly necessary technologies
                </h3>
                <p>
                  Some technologies may be required for basic website functions,
                  security or services explicitly requested by a visitor.
                </p>
                <h3 className="font-semibold text-foreground">
                  Preference technologies
                </h3>
                <p>
                  These may remember settings such as language or display
                  preferences, if those features are implemented.
                </p>
                <h3 className="font-semibold text-foreground">
                  Analytics technologies
                </h3>
                <p>
                  These may measure website usage and performance. Their
                  presence on MyLife has not yet been confirmed.
                </p>
                <h3 className="font-semibold text-foreground">
                  Advertising technologies
                </h3>
                <p>
                  Advertising or cross-site tracking technologies should only be
                  described here if they are actually used. Their use by MyLife
                  has not been confirmed.
                </p>
              </CookieSection>

              <CookieSection
                id="third-party"
                number="05"
                title="Third-Party Technologies"
              >
                <p>
                  Some website features may rely on services operated by third
                  parties. If those services use cookies or similar
                  technologies, their providers, purposes and relevant privacy
                  information should be identified here.
                </p>
                <p>
                  The final policy must list the actual providers discovered
                  during the website and application audit. No third-party
                  tracking provider is asserted by this draft.
                </p>
              </CookieSection>

              <CookieSection
                id="managing-cookies"
                number="06"
                title="Managing Cookies"
              >
                <p>
                  Most browsers allow visitors to review, block or delete
                  cookies through browser settings. The exact controls vary by
                  browser and device.
                </p>
                <p>
                  Blocking certain cookies may affect website functionality or
                  prevent features that depend on stored preferences or sessions
                  from working as expected.
                </p>
                <p>
                  Where applicable law requires consent for non-essential
                  technologies, the website should provide an appropriate
                  consent mechanism before those technologies are activated.
                </p>
              </CookieSection>

              <CookieSection
                id="retention"
                number="07"
                title="Cookie Retention"
              >
                <p>
                  Cookies may be session-based or persistent. Session cookies
                  are generally removed when a browser session ends, while
                  persistent cookies remain until their expiry or deletion.
                </p>
                <p>
                  Actual cookie names, providers, purposes, lifetimes and
                  storage locations must be documented in a cookie inventory
                  before this policy is finalised.
                </p>
              </CookieSection>

              <CookieSection
                id="policy-changes"
                number="08"
                title="Policy Changes"
              >
                <p>
                  This policy may be updated when the website technology,
                  third-party integrations or applicable legal requirements
                  change.
                </p>
                <p>
                  The latest version should display an accurate update date.
                  Material changes should be communicated where required.
                </p>
              </CookieSection>

              <CookieSection id="contact" number="09" title="Contact Us">
                <p>
                  For questions about cookies or website privacy, visit the
                  MyLife contact page.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
                >
                  Contact MyLife <ArrowRight size={15} />
                </Link>
                <p>
                  The responsible entity and official privacy contact details
                  must be confirmed before publication.
                </p>
              </CookieSection>

              <div className="border-t border-border py-8">
                <p className="text-xs leading-6 text-foreground-muted">
                  Working draft. Before publication, audit the production
                  website for cookies, local storage, analytics, embedded
                  content, consent requirements and third-party scripts.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E9E7EF] bg-white">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Related information
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Explore other legal pages
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <Link
                href="/privacy-policy"
                className="group flex items-center justify-between rounded-2xl border border-[#E9E7EF] p-5 transition hover:border-brand/30 hover:shadow-md"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    Privacy Policy
                  </p>
                  <p className="mt-1 text-sm text-foreground-secondary">
                    How information is handled
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
                />
              </Link>
              <Link
                href="/terms"
                className="group flex items-center justify-between rounded-2xl border border-[#E9E7EF] p-5 transition hover:border-brand/30 hover:shadow-md"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    Terms and Conditions
                  </p>
                  <p className="mt-1 text-sm text-foreground-secondary">
                    Rules for using MyLife
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
