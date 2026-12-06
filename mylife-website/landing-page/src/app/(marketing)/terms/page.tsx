import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  FileText,
  Info,
  LockKeyhole,
  Scale,
  ShieldCheck,
} from "lucide-react";

const sections = [
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "about-mylife", title: "About MyLife" },
  { id: "eligibility", title: "Eligibility" },
  { id: "accounts", title: "Accounts and Registration" },
  { id: "responsibilities", title: "User Responsibilities" },
  { id: "acceptable-use", title: "Acceptable Use" },
  { id: "user-content", title: "Your Content and Information" },
  { id: "financial-information", title: "Financial Information" },
  { id: "reminders", title: "Reminders and Notifications" },
  { id: "documents", title: "Documents and Files" },
  { id: "third-party", title: "Third-Party Services" },
  { id: "availability", title: "Service Availability" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "termination", title: "Suspension and Termination" },
  { id: "liability", title: "Limitation of Liability" },
  { id: "changes", title: "Changes to These Terms" },
  { id: "governing-law", title: "Governing Law" },
  { id: "contact", title: "Contact Us" },
];

function TermsSection({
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

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F7F7FA]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#EAE6F2] bg-[#F8F6FF]">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl py-10 sm:py-14 lg:py-16">
            {/* Breadcrumb */}
            <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-foreground-secondary">
              <Link href="/" className="transition hover:text-brand">
                Home
              </Link>
              <ChevronRight size={14} />
              <span>Legal</span>
              <ChevronRight size={14} />
              <span className="font-medium text-foreground">
                Terms and Conditions
              </span>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_350px] lg:gap-16">
              {/* Hero content */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  <Scale size={15} />
                  Legal Agreement
                </div>

                <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem]">
                  Clear terms.
                  <br />
                  <span className="text-brand">Better understanding.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                  These Terms and Conditions explain the rules and
                  responsibilities that apply when you access or use MyLife and
                  its associated services.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm text-foreground-secondary">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={16} className="text-brand" />
                    Last updated: 06/12/2026
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <FileText size={16} className="text-brand" />
                    18 sections
                  </span>
                </div>
              </div>

              {/* Hero information panel */}
              <div className="rounded-2xl border border-[#E9E3F7] bg-white p-6 shadow-[0_18px_55px_-35px_rgba(70,45,150,0.25)] sm:p-7">
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                  <Scale size={23} strokeWidth={1.8} />
                </div>

                <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                  Using MyLife
                </h2>

                <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                  A few important principles help keep the application useful,
                  secure and respectful for everyone.
                </p>

                <div className="mt-6 space-y-4 border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <ShieldCheck size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Responsible account use
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <LockKeyhole size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Account and information security
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <FileText size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Clear service responsibilities
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main document */}
      <section className="bg-[#F7F7FA]">
        <div className="container section-padding">
          <div className="mx-auto grid max-w-6xl items-start gap-7 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-9">
            {/* Sidebar */}
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-2xl border border-[#E9E7EF] bg-white shadow-sm">
                <div className="border-b border-border px-5 py-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                    Document navigation
                  </p>

                  <h2 className="mt-2 text-lg font-semibold text-foreground">
                    On this page
                  </h2>

                  <p className="mt-1 text-xs leading-5 text-foreground-secondary">
                    Browse the Terms and Conditions.
                  </p>
                </div>

                <nav aria-label="Terms sections" className="p-3">
                  <ul className="space-y-1">
                    {sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] leading-5 text-foreground-secondary transition hover:bg-[#F0EBFF] hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#F5F4F8] text-[11px] font-semibold text-foreground-muted transition group-hover:bg-white group-hover:text-brand">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="min-w-0 flex-1">
                            {section.title}
                          </span>

                          <ChevronRight
                            size={14}
                            className="shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="border-t border-border bg-[#FCFBFE] p-5">
                  <p className="text-xs leading-6 text-foreground-secondary">
                    Have a question about these terms?
                  </p>

                  <Link
                    href="/contact"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Contact MyLife
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#E9E3F7] bg-[#F0EBFF] p-5">
                <div className="flex items-center gap-2 text-brand">
                  <Info size={19} />
                  <p className="text-sm font-semibold">Read before using</p>
                </div>

                <p className="mt-2 text-xs leading-6 text-foreground-secondary">
                  Please review these terms alongside the MyLife Privacy Policy
                  to understand how the services operate.
                </p>

                <Link
                  href="/privacy-policy"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-brand hover:underline"
                >
                  Read Privacy Policy
                  <ArrowRight size={14} />
                </Link>
              </div>
            </aside>

            {/* Document */}
            <article className="min-w-0 rounded-2xl border border-[#E9E7EF] bg-white px-5 shadow-sm sm:px-9 lg:px-12">
              <div className="border-b border-border py-7">
                <div className="flex items-start gap-3 rounded-xl border border-[#E9E3F7] bg-[#FAF8FF] p-4 sm:p-5">
                  <Info size={19} className="mt-0.5 shrink-0 text-brand" />

                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Terms and Conditions draft
                    </p>

                    <p className="mt-1 text-sm leading-7 text-foreground-secondary">
                      This document is a working draft. It must be reviewed
                      against the actual MyLife service, business arrangements
                      and applicable laws before publication.
                    </p>
                  </div>
                </div>
              </div>

              <TermsSection
                id="acceptance"
                number="01"
                title="Acceptance of Terms"
              >
                <p>
                  These Terms and Conditions govern access to and use of the
                  MyLife Android application, website and associated services.
                </p>

                <p>
                  By accessing or using MyLife, you acknowledge that you have
                  had an opportunity to review these terms. If you do not agree
                  with them, you should not use the services.
                </p>

                <p>
                  These terms should be presented to users in an appropriate
                  manner before or during account registration, with any legally
                  required acceptance mechanism.
                </p>
              </TermsSection>

              <TermsSection id="about-mylife" number="02" title="About MyLife">
                <p>
                  MyLife is a personal assistant application intended to help
                  users organise everyday activities and manage personal
                  productivity information.
                </p>

                <p>
                  Depending on the features made available, the application may
                  include:
                </p>

                <ul className="list-disc space-y-2 pl-6 marker:text-brand">
                  <li>Task management and reminders.</li>
                  <li>Calendar and event management.</li>
                  <li>Expense and financial record tracking.</li>
                  <li>Goal and habit tracking.</li>
                  <li>Notes and journal entries.</li>
                  <li>Document management.</li>
                  <li>Dashboard summaries and related tools.</li>
                </ul>

                <p>
                  Features may change as the application is developed and
                  maintained.
                </p>
              </TermsSection>

              <TermsSection id="eligibility" number="03" title="Eligibility">
                <p>
                  You may use MyLife only if you are legally capable of entering
                  into an agreement under the laws applicable to you.
                </p>

                <p>
                  The minimum age for using MyLife must be established and
                  clearly communicated before public release. Where parental or
                  guardian consent is legally required, the appropriate process
                  must be provided.
                </p>

                <p>
                  You are responsible for ensuring that your use of MyLife
                  complies with applicable laws and regulations.
                </p>
              </TermsSection>

              <TermsSection
                id="accounts"
                number="04"
                title="Accounts and Registration"
              >
                <p>
                  Certain MyLife features require a registered account. You may
                  be required to provide an email address, create a password and
                  complete email verification.
                </p>

                <p>
                  You agree to provide accurate information when registering and
                  to keep your account information reasonably up to date.
                </p>

                <p>
                  You are responsible for maintaining the confidentiality of
                  your password and for activity performed through your account,
                  subject to applicable law.
                </p>

                <p>
                  If you suspect unauthorised access to your account, take
                  appropriate steps to secure it and contact MyLife through the
                  available support channel.
                </p>

                <p>
                  Account recovery, password changes and account deletion are
                  subject to the functionality made available in the
                  application.
                </p>
              </TermsSection>

              <TermsSection
                id="responsibilities"
                number="05"
                title="User Responsibilities"
              >
                <p>When using MyLife, you agree to:</p>

                <ul className="list-disc space-y-2 pl-6 marker:text-brand">
                  <li>Use the application lawfully and responsibly.</li>
                  <li>Protect your account credentials.</li>
                  <li>
                    Provide information that you are authorised to provide.
                  </li>
                  <li>Keep your device and application reasonably secure.</li>
                  <li>
                    Review important personal information you enter and maintain
                    appropriate backups where necessary.
                  </li>
                  <li>
                    Avoid using the application to store or distribute unlawful
                    or harmful material.
                  </li>
                </ul>
              </TermsSection>

              <TermsSection
                id="acceptable-use"
                number="06"
                title="Acceptable Use"
              >
                <p>You must not use MyLife to:</p>

                <ul className="list-disc space-y-2 pl-6 marker:text-brand">
                  <li>Violate applicable laws or regulations.</li>
                  <li>Attempt unauthorised access to accounts or systems.</li>
                  <li>
                    Interfere with the operation or security of the service.
                  </li>
                  <li>Distribute malicious software or harmful content.</li>
                  <li>
                    Exploit application vulnerabilities or misuse technical
                    functionality.
                  </li>
                  <li>
                    Use the service to infringe another person's rights or
                    privacy.
                  </li>
                </ul>

                <p>
                  Suspected misuse may be investigated and addressed through
                  measures permitted by applicable law.
                </p>
              </TermsSection>

              <TermsSection
                id="user-content"
                number="07"
                title="Your Content and Information"
              >
                <p>
                  You retain whatever rights you have in the information and
                  content you submit to MyLife, subject to applicable law and
                  the rights of others.
                </p>

                <p>
                  This may include tasks, notes, journal entries, calendar
                  events, financial records, goals, habits and documents.
                </p>

                <p>
                  You are responsible for ensuring that you have the necessary
                  rights and permissions to submit information or files through
                  the application.
                </p>

                <p>
                  You authorise MyLife to process and store your submitted
                  content as necessary to provide the functionality you request,
                  subject to the Privacy Policy and applicable law.
                </p>
              </TermsSection>

              <TermsSection
                id="financial-information"
                number="08"
                title="Financial Information"
              >
                <p>
                  MyLife may provide tools for recording expenses, income,
                  transactions, categories and financial summaries.
                </p>

                <p>
                  These tools are intended for personal record keeping and
                  organisation. Unless a separate service expressly states
                  otherwise, MyLife does not provide investment, tax, accounting
                  or professional financial advice.
                </p>

                <p>
                  You are responsible for checking the accuracy of financial
                  information you enter and for independently verifying
                  important calculations or records before relying on them.
                </p>
              </TermsSection>

              <TermsSection
                id="reminders"
                number="09"
                title="Reminders and Notifications"
              >
                <p>
                  MyLife may provide reminders, scheduled activities and in-app
                  notifications to help you manage your routine.
                </p>

                <p>
                  Notification delivery may depend on application permissions,
                  device settings, connectivity, background execution and the
                  availability of relevant services.
                </p>

                <p>
                  You should not rely exclusively on MyLife notifications for
                  emergencies, critical deadlines, medical requirements or other
                  situations where missing a notification could cause harm.
                </p>
              </TermsSection>

              <TermsSection
                id="documents"
                number="10"
                title="Documents and Files"
              >
                <p>
                  MyLife may provide functionality for uploading, storing,
                  viewing and managing personal documents.
                </p>

                <p>
                  You are responsible for ensuring that uploaded files are
                  lawful, appropriate and within any supported file size or
                  format restrictions.
                </p>

                <p>
                  You should retain independent copies of important documents.
                  Availability, storage persistence, file limits and deletion
                  behaviour depend on the implemented document storage service.
                </p>

                <p>
                  Do not upload files that you do not have permission to store
                  or process.
                </p>
              </TermsSection>

              <TermsSection
                id="third-party"
                number="11"
                title="Third-Party Services"
              >
                <p>
                  MyLife may depend on third-party providers for infrastructure,
                  hosting, database services, email delivery and other technical
                  functionality.
                </p>

                <p>
                  Third-party services may be subject to separate terms, privacy
                  policies and operational conditions.
                </p>

                <p>
                  MyLife is not responsible for independent third-party services
                  beyond the responsibilities imposed by applicable law or
                  contractual arrangements.
                </p>
              </TermsSection>

              <TermsSection
                id="availability"
                number="12"
                title="Service Availability"
              >
                <p>
                  We aim to maintain a useful and reliable application, but
                  uninterrupted availability cannot be guaranteed.
                </p>

                <p>
                  Access may be affected by maintenance, updates, technical
                  problems, network conditions, third-party provider
                  interruptions or other circumstances.
                </p>

                <p>
                  Features may be changed, suspended or discontinued as the
                  application evolves, subject to applicable law and any
                  obligations that apply.
                </p>
              </TermsSection>

              <TermsSection
                id="intellectual-property"
                number="13"
                title="Intellectual Property"
              >
                <p>
                  The MyLife name, branding, application design, software,
                  website content and associated materials may be protected by
                  intellectual property laws.
                </p>

                <p>
                  Except for rights expressly granted to you or permitted by
                  law, you may not copy, modify, distribute, reverse engineer or
                  commercially exploit protected parts of MyLife without
                  appropriate authorisation.
                </p>

                <p>
                  These terms do not transfer ownership of your personal content
                  to MyLife.
                </p>
              </TermsSection>

              <TermsSection
                id="termination"
                number="14"
                title="Suspension and Termination"
              >
                <p>
                  You may stop using MyLife at any time. Account deletion may be
                  available through the application or through the documented
                  deletion request process.
                </p>

                <p>
                  Access may be restricted or suspended where reasonably
                  necessary to address suspected misuse, protect the service or
                  comply with applicable legal obligations.
                </p>

                <p>
                  Any account suspension or termination process should be
                  carried out in accordance with applicable law and any required
                  notice or procedural protections.
                </p>

                <p>
                  The treatment of personal information after termination is
                  described in the Privacy Policy and the applicable data
                  deletion process.
                </p>
              </TermsSection>

              <TermsSection
                id="liability"
                number="15"
                title="Limitation of Liability"
              >
                <p>
                  To the extent permitted by applicable law, MyLife is not
                  responsible for losses arising from circumstances outside its
                  reasonable control, including interruptions caused by network
                  providers, devices or third-party infrastructure.
                </p>

                <p>
                  Nothing in these terms excludes or limits liability that
                  cannot legally be excluded or limited.
                </p>

                <p>
                  Any liability limitations, exclusions, warranties or remedies
                  must be reviewed and finalised in accordance with the laws
                  that apply to the service and its operator.
                </p>
              </TermsSection>

              <TermsSection
                id="changes"
                number="16"
                title="Changes to These Terms"
              >
                <p>
                  These Terms and Conditions may be revised to reflect changes
                  in MyLife, its features, technical services or applicable
                  legal requirements.
                </p>

                <p>
                  The updated version should display its effective date. Where
                  required, users will be informed of material changes through
                  an appropriate communication method.
                </p>

                <p>
                  Continued use of the service after changes take effect will be
                  governed by the revised terms to the extent permitted by
                  applicable law.
                </p>
              </TermsSection>

              <TermsSection
                id="governing-law"
                number="17"
                title="Governing Law"
              >
                <p>
                  These terms must identify the governing law and appropriate
                  jurisdiction applicable to the MyLife service.
                </p>

                <p>
                  The responsible entity, its location and applicable consumer
                  protection requirements must be confirmed before this section
                  is finalised.
                </p>

                <p>
                  Nothing in these terms is intended to remove rights that
                  cannot legally be waived under applicable law.
                </p>
              </TermsSection>

              <TermsSection id="contact" number="18" title="Contact Us">
                <p>
                  If you have questions about these Terms and Conditions or the
                  use of MyLife, you can visit the contact page.
                </p>

                <div className="mt-6 rounded-xl border border-[#E9E7EF] bg-[#FAF9FC] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                      <FileText size={19} />
                    </div>

                    <div>
                      <p className="font-semibold text-foreground">
                        MyLife — General Enquiries
                      </p>
                      <p className="mt-1 text-xs text-foreground-secondary">
                        Questions about these terms and services
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-foreground-secondary">
                    The responsible entity name and official contact details
                    must be added before publication.
                  </p>

                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Visit Contact
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </TermsSection>

              <div className="border-t border-border py-8">
                <p className="text-xs leading-6 text-foreground-muted">
                  This document is a working Terms and Conditions draft, not
                  legal advice. It should be reviewed against the actual MyLife
                  product, operating arrangements and applicable laws before
                  publication.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Related legal pages */}
      <section className="border-t border-[#E9E7EF] bg-white">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  More information
                </p>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                  Related legal pages
                </h2>
              </div>

              <Link
                href="/support"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
              >
                Visit Support
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <Link
                href="/privacy-policy"
                className="group flex items-center justify-between rounded-2xl border border-[#E9E7EF] bg-white p-5 transition hover:border-brand/30 hover:shadow-md sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                    <ShieldCheck size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-foreground">
                      Privacy Policy
                    </p>
                    <p className="mt-1 text-sm text-foreground-secondary">
                      How information is handled
                    </p>
                  </div>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
                />
              </Link>

              <Link
                href="/data-deletion"
                className="group flex items-center justify-between rounded-2xl border border-[#E9E7EF] bg-white p-5 transition hover:border-brand/30 hover:shadow-md sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                    <LockKeyhole size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-foreground">
                      Data Deletion
                    </p>
                    <p className="mt-1 text-sm text-foreground-secondary">
                      Account and data information
                    </p>
                  </div>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
