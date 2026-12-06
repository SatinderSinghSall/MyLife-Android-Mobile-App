import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  FileText,
  Info,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

const sections = [
  { id: "general", title: "General Information" },
  { id: "financial", title: "Financial Information" },
  { id: "professional", title: "Professional Advice" },
  { id: "reminders", title: "Reminders and Notifications" },
  { id: "accuracy", title: "Accuracy of Information" },
  { id: "availability", title: "Service Availability" },
  { id: "external-links", title: "External Links and Services" },
  { id: "liability", title: "Limitation of Responsibility" },
  { id: "changes", title: "Changes to This Disclaimer" },
  { id: "contact", title: "Contact Us" },
];

function DisclaimerSection({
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

export default function DisclaimerPage() {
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
              <span className="font-medium text-foreground">Disclaimer</span>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_350px] lg:gap-16">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  <Scale size={15} />
                  Important Information
                </div>

                <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem]">
                  Understand the
                  <br />
                  <span className="text-brand">limits of MyLife.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                  Important information about the intended use of MyLife, its
                  features, the information it provides and the responsibilities
                  that come with using the application.
                </p>

                <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-sm text-foreground-secondary">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={16} className="text-brand" />
                    Last updated: 06/12/2026
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FileText size={16} className="text-brand" />
                    10 sections
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E9E3F7] bg-white p-6 shadow-sm sm:p-7">
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                  <ShieldAlert size={23} />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-foreground">
                  Important to understand
                </h2>
                <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                  MyLife helps organise information and activities. It should
                  not replace independent judgement or qualified professional
                  guidance.
                </p>
                <div className="mt-6 space-y-4 border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <Scale size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      No professional advice
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      Verify important information
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      Use features responsibly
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
                    Browse disclaimer topics.
                  </p>
                </div>
                <nav aria-label="Disclaimer sections" className="p-3">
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
                    Need assistance?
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
                <Info size={19} className="text-brand" />
                <p className="mt-2 text-sm font-semibold text-foreground">
                  Read the full terms
                </p>
                <p className="mt-2 text-xs leading-6 text-foreground-secondary">
                  This disclaimer should be read with the Terms and Conditions.
                </p>
                <Link
                  href="/terms"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-brand hover:underline"
                >
                  Terms and Conditions <ArrowRight size={14} />
                </Link>
              </div>
            </aside>

            <article className="min-w-0 rounded-2xl border border-[#E9E7EF] bg-white px-5 shadow-sm sm:px-9 lg:px-12">
              <div className="border-b border-border py-7">
                <div className="flex items-start gap-3 rounded-xl border border-[#E9E3F7] bg-[#FAF8FF] p-4 sm:p-5">
                  <Info size={19} className="mt-0.5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Please read carefully
                    </p>
                    <p className="mt-1 text-sm leading-7 text-foreground-secondary">
                      This disclaimer describes the intended general limitations
                      of the application. It must be reviewed for consistency
                      with the actual service and applicable law before
                      publication.
                    </p>
                  </div>
                </div>
              </div>

              <DisclaimerSection
                id="general"
                number="01"
                title="General Information"
              >
                <p>
                  MyLife is a personal productivity and organisation
                  application. Its features are designed to help users manage
                  information and everyday activities.
                </p>
                <p>
                  Information, summaries, calculations and tools provided by
                  MyLife are intended for general organisational purposes. They
                  may not be suitable for every individual circumstance.
                </p>
                <p>
                  You remain responsible for how you interpret and use
                  information displayed by the application.
                </p>
              </DisclaimerSection>

              <DisclaimerSection
                id="financial"
                number="02"
                title="Financial Information"
              >
                <p>
                  MyLife may provide features for recording income, expenses,
                  transactions, categories and financial summaries.
                </p>
                <p>
                  These features are intended for personal record keeping and
                  organisation. They do not constitute investment, financial
                  planning, tax, accounting, lending or other regulated
                  professional advice.
                </p>
                <p>
                  Financial calculations and records should be checked
                  independently before being used for important decisions, tax
                  filings, reporting or financial commitments.
                </p>
                <p>
                  Consult an appropriately qualified professional for advice
                  relating to your circumstances.
                </p>
              </DisclaimerSection>

              <DisclaimerSection
                id="professional"
                number="03"
                title="Professional Advice"
              >
                <p>
                  MyLife is not a substitute for qualified legal, medical,
                  mental health, financial, tax or other professional advice.
                </p>
                <p>
                  Do not rely on general organisational tools or information
                  within the application to diagnose a condition, make legal
                  decisions or determine an appropriate course of professional
                  treatment.
                </p>
                <p>
                  Seek guidance from a qualified professional when a situation
                  requires specialist knowledge.
                </p>
              </DisclaimerSection>

              <DisclaimerSection
                id="reminders"
                number="04"
                title="Reminders and Notifications"
              >
                <p>
                  Reminders and notifications are provided as organisational
                  aids. Delivery may depend on device permissions, network
                  connectivity, device settings, operating system behaviour and
                  service availability.
                </p>
                <p>
                  Notifications may be delayed, interrupted, disabled or not
                  delivered. You should not rely exclusively on MyLife for
                  emergency alerts, medication schedules, critical appointments,
                  safety warnings or legally important deadlines.
                </p>
                <p>
                  Use appropriate independent systems for time-critical or
                  safety-critical requirements.
                </p>
              </DisclaimerSection>

              <DisclaimerSection
                id="accuracy"
                number="05"
                title="Accuracy of Information"
              >
                <p>
                  MyLife may display information entered by users or generated
                  from user-provided records.
                </p>
                <p>
                  We cannot assume that information entered by a user is
                  complete, accurate or current. Users should review important
                  records and verify calculations, dates, summaries and other
                  information before relying on them.
                </p>
                <p>
                  Features and calculations may change as the application is
                  updated.
                </p>
              </DisclaimerSection>

              <DisclaimerSection
                id="availability"
                number="06"
                title="Service Availability"
              >
                <p>
                  We aim to maintain the availability and functionality of
                  MyLife, but uninterrupted access cannot be guaranteed.
                </p>
                <p>
                  Temporary interruptions may occur due to maintenance, software
                  updates, network problems, hosting issues, third-party service
                  interruptions or circumstances outside reasonable control.
                </p>
                <p>
                  Users should maintain independent copies of important
                  information where appropriate.
                </p>
              </DisclaimerSection>

              <DisclaimerSection
                id="external-links"
                number="07"
                title="External Links and Services"
              >
                <p>
                  The website or application may contain links to external
                  websites or services. Those services may operate independently
                  and have their own terms, privacy policies and practices.
                </p>
                <p>
                  A link does not necessarily imply endorsement, partnership or
                  responsibility for the content or operation of the external
                  service.
                </p>
                <p>
                  Review third-party terms and privacy information before using
                  an external service.
                </p>
              </DisclaimerSection>

              <DisclaimerSection
                id="liability"
                number="08"
                title="Limitation of Responsibility"
              >
                <p>
                  To the extent permitted by applicable law, MyLife is not
                  responsible for consequences arising from inaccurate
                  user-entered information, missed notifications, interruptions
                  outside reasonable control or decisions made without
                  appropriate independent verification.
                </p>
                <p>
                  Nothing in this disclaimer excludes or limits any
                  responsibility or liability that cannot legally be excluded or
                  limited.
                </p>
                <p>
                  This section must be reviewed alongside the Terms and
                  Conditions and applicable consumer protection laws.
                </p>
              </DisclaimerSection>

              <DisclaimerSection
                id="changes"
                number="09"
                title="Changes to This Disclaimer"
              >
                <p>
                  This disclaimer may be updated to reflect changes to
                  application features, services or applicable legal
                  requirements.
                </p>
                <p>
                  The published version should display its actual update date.
                  Material changes should be communicated where required.
                </p>
              </DisclaimerSection>

              <DisclaimerSection id="contact" number="10" title="Contact Us">
                <p>
                  For questions about this disclaimer or the intended use of
                  MyLife, visit the contact page.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
                >
                  Contact MyLife <ArrowRight size={15} />
                </Link>
                <p>
                  The responsible entity and official contact details must be
                  confirmed before publication.
                </p>
              </DisclaimerSection>

              <div className="border-t border-border py-8">
                <p className="text-xs leading-6 text-foreground-muted">
                  Working draft. This disclaimer is not a substitute for legal
                  advice. Its terms must be reviewed against the actual MyLife
                  service and applicable laws before publication.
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
              Related legal pages
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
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
              <Link
                href="/privacy-policy"
                className="group flex items-center justify-between rounded-2xl border border-[#E9E7EF] p-5 transition hover:border-brand/30 hover:shadow-md"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    Privacy Policy
                  </p>
                  <p className="mt-1 text-sm text-foreground-secondary">
                    Personal information practices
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
