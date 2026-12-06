import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  FileText,
  Info,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "how-we-use-information", title: "How We Use Information" },
  { id: "data-storage", title: "Data Storage and Hosting" },
  { id: "data-sharing", title: "Data Sharing" },
  { id: "data-retention", title: "Data Retention" },
  { id: "security", title: "Data Security" },
  { id: "cookies", title: "Cookies and Analytics" },
  { id: "your-rights", title: "Your Privacy Choices" },
  { id: "childrens-privacy", title: "Children's Privacy" },
  { id: "third-party-services", title: "Third-Party Services" },
  { id: "policy-changes", title: "Changes to This Policy" },
  { id: "contact", title: "Contact Us" },
];

function PolicySection({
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

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F7F7FA]">
      {/* =======================================================
          HERO
      ======================================================= */}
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
                Privacy Policy
              </span>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_350px] lg:gap-16">
              {/* Hero content */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  <ShieldCheck size={15} />
                  Privacy & Data Protection
                </div>

                <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem]">
                  Your privacy.
                  <br />
                  <span className="text-brand">Our responsibility.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                  Learn how MyLife handles account information and the personal
                  information you add while managing your everyday life. This
                  policy explains our information practices and your available
                  privacy choices.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm text-foreground-secondary">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={16} className="text-brand" />
                    Last updated: 06/12/2026
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <FileText size={16} className="text-brand" />
                    13 sections
                  </span>
                </div>
              </div>

              {/* Hero information panel */}
              <div className="rounded-2xl border border-[#E9E3F7] bg-white p-6 shadow-[0_18px_55px_-35px_rgba(70,45,150,0.25)] sm:p-7">
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                  <LockKeyhole size={23} strokeWidth={1.8} />
                </div>

                <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                  Privacy at a glance
                </h2>

                <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                  Understand the information associated with your MyLife account
                  and the services used to operate the application.
                </p>

                <div className="mt-6 space-y-4 border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <ShieldCheck size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Account information
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <FileText size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Personal productivity data
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <LockKeyhole size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Privacy and data choices
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          POLICY CONTENT
      ======================================================= */}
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
                    Browse the Privacy Policy sections.
                  </p>
                </div>

                <nav aria-label="Privacy policy sections" className="p-3">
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
                    Have a question about your personal information?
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

              {/* Privacy note */}
              <div className="mt-4 rounded-2xl border border-[#E9E3F7] bg-[#F0EBFF] p-5">
                <div className="flex items-center gap-2 text-brand">
                  <ShieldCheck size={19} />
                  <p className="text-sm font-semibold">Stay informed</p>
                </div>

                <p className="mt-2 text-xs leading-6 text-foreground-secondary">
                  Review how your information is handled and keep your account
                  credentials private.
                </p>

                <Link
                  href="/data-deletion"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-brand hover:underline"
                >
                  Data deletion information
                  <ArrowRight size={14} />
                </Link>
              </div>
            </aside>

            {/* Main policy document */}
            <article className="min-w-0 rounded-2xl border border-[#E9E7EF] bg-white px-5 shadow-sm sm:px-9 lg:px-12">
              {/* Draft notice */}
              <div className="border-b border-border py-7">
                <div className="flex items-start gap-3 rounded-xl border border-[#E9E3F7] bg-[#FAF8FF] p-4 sm:p-5">
                  <Info size={19} className="mt-0.5 shrink-0 text-brand" />

                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Privacy policy draft
                    </p>

                    <p className="mt-1 text-sm leading-7 text-foreground-secondary">
                      This policy is being prepared for publication. Its
                      contents must be verified against the actual MyLife
                      application, its services and applicable legal
                      requirements.
                    </p>
                  </div>
                </div>
              </div>

              {/* 01 Introduction */}
              <PolicySection id="introduction" number="01" title="Introduction">
                <p>
                  MyLife is a personal assistant application designed to help
                  users organise everyday activities, manage personal
                  information and keep track of their productivity.
                </p>

                <p>
                  This Privacy Policy describes how information may be
                  collected, used, stored and handled when you use the MyLife
                  Android application and its associated website and services.
                </p>

                <p>
                  By using MyLife, you should review this policy so that you
                  understand the information practices applicable to the
                  services.
                </p>

                <p>
                  The entity responsible for operating MyLife and handling
                  personal information must be identified here before this
                  policy is published.
                </p>
              </PolicySection>

              {/* 02 Information collected */}
              <PolicySection
                id="information-we-collect"
                number="02"
                title="Information We Collect"
              >
                <p>
                  The information handled by MyLife depends on the features you
                  choose to use and the information you provide.
                </p>

                <h3 className="pt-2 text-base font-semibold text-foreground">
                  2.1 Account information
                </h3>

                <p>
                  When creating or managing an account, you may provide
                  information such as your email address, password and
                  information required for account verification.
                </p>

                <p>
                  Email verification codes may be generated and processed as
                  part of account verification and authentication workflows.
                </p>

                <h3 className="pt-2 text-base font-semibold text-foreground">
                  2.2 Productivity information
                </h3>

                <p>
                  Depending on the features you use, MyLife may process
                  information you enter into the application, including:
                </p>

                <ul className="list-disc space-y-2 pl-6 marker:text-brand">
                  <li>
                    Tasks, task descriptions, priorities and completion status.
                  </li>
                  <li>
                    Reminders, dates, schedules and notification preferences.
                  </li>
                  <li>Calendar events and related details.</li>
                  <li>Financial transactions, amounts and categories.</li>
                  <li>Goals, progress information and habits.</li>
                  <li>Notes, journal entries and personal writing.</li>
                  <li>Document names, metadata and uploaded files.</li>
                </ul>

                <h3 className="pt-2 text-base font-semibold text-foreground">
                  2.3 Technical and device information
                </h3>

                <p>
                  The application and its infrastructure may process technical
                  information needed to operate the services, maintain account
                  sessions, troubleshoot problems and protect the platform. The
                  exact technical information collected must be confirmed
                  against the production implementation.
                </p>
              </PolicySection>

              {/* 03 Use of information */}
              <PolicySection
                id="how-we-use-information"
                number="03"
                title="How We Use Information"
              >
                <p>
                  Information provided through MyLife may be used for purposes
                  connected with operating and maintaining the application,
                  including:
                </p>

                <ul className="list-disc space-y-2 pl-6 marker:text-brand">
                  <li>Creating and managing user accounts.</li>
                  <li>Verifying email addresses and authenticating users.</li>
                  <li>
                    Providing the productivity features requested by users.
                  </li>
                  <li>Saving and retrieving user-created information.</li>
                  <li>Generating dashboards and relevant summaries.</li>
                  <li>Managing reminders and in-app notifications.</li>
                  <li>Maintaining application security and reliability.</li>
                  <li>
                    Responding to support requests, where support processing is
                    enabled.
                  </li>
                </ul>

                <p>
                  The actual purposes and legal basis for processing should be
                  documented and confirmed before publication.
                </p>
              </PolicySection>

              {/* 04 Storage */}
              <PolicySection
                id="data-storage"
                number="04"
                title="Data Storage and Hosting"
              >
                <p>
                  MyLife uses a backend built with Node.js and Express and a
                  MongoDB database for application data. The current deployment
                  uses Vercel for backend hosting and MongoDB Atlas for database
                  hosting.
                </p>

                <p>
                  Information submitted through the application may be
                  transmitted to and processed by these services to provide
                  application functionality.
                </p>

                <p>
                  Uploaded documents and files may use a separate storage
                  mechanism. The production storage provider, persistence
                  arrangements, access controls and applicable storage locations
                  must be confirmed before this section is finalised.
                </p>

                <p>
                  The locations where data is processed or stored, including any
                  international transfers, should be verified with the relevant
                  service configurations and providers.
                </p>
              </PolicySection>

              {/* 05 Sharing */}
              <PolicySection id="data-sharing" number="05" title="Data Sharing">
                <p>
                  MyLife should only disclose personal information where
                  necessary for the operation of the services, where authorised
                  by the user, or where disclosure is otherwise permitted or
                  required by applicable law.
                </p>

                <p>
                  Infrastructure and service providers may process information
                  on behalf of the application when providing hosting, database,
                  email delivery or other technical services.
                </p>

                <p>
                  The specific providers, purposes, data categories and
                  contractual arrangements must be identified before this
                  section is published.
                </p>

                <p>
                  This draft does not make a blanket claim that information is
                  never shared with third parties.
                </p>
              </PolicySection>

              {/* 06 Retention */}
              <PolicySection
                id="data-retention"
                number="06"
                title="Data Retention"
              >
                <p>
                  Personal information should only be retained for as long as
                  necessary for the purposes for which it is processed, subject
                  to applicable legal obligations and legitimate operational
                  requirements.
                </p>

                <p>
                  Account records, authentication records, user-created content,
                  uploaded documents, logs and backups may have different
                  retention requirements.
                </p>

                <p>
                  The actual retention periods, backup deletion process and
                  handling of information after account deletion must be
                  confirmed before publication.
                </p>
              </PolicySection>

              {/* 07 Security */}
              <PolicySection id="security" number="07" title="Data Security">
                <p>
                  MyLife uses application and infrastructure components to
                  support account authentication and the handling of user
                  information.
                </p>

                <p>
                  Appropriate technical and organisational safeguards should be
                  maintained to protect information against unauthorised access,
                  loss, misuse or alteration.
                </p>

                <p>
                  No online service can guarantee absolute security. Users
                  should protect their account credentials and avoid sharing
                  passwords, email verification codes or authentication tokens.
                </p>

                <p>
                  The final policy should describe only security measures that
                  have actually been implemented and verified.
                </p>
              </PolicySection>

              {/* 08 Cookies */}
              <PolicySection
                id="cookies"
                number="08"
                title="Cookies and Analytics"
              >
                <p>
                  The MyLife website may use cookies or similar technologies
                  where required for website functionality, preferences,
                  security or other documented purposes.
                </p>

                <p>
                  The use of analytics tools, advertising technologies, tracking
                  pixels and non-essential cookies has not yet been confirmed
                  for this policy.
                </p>

                <p>
                  Before publication, the website and Android application should
                  be reviewed to identify any analytics or tracking services,
                  the information they collect, and any consent or preference
                  controls that may be required.
                </p>
              </PolicySection>

              {/* 09 User rights */}
              <PolicySection
                id="your-rights"
                number="09"
                title="Your Privacy Choices"
              >
                <p>
                  Depending on applicable law and the circumstances of
                  processing, users may have rights concerning their personal
                  information. These may include requesting access, correction,
                  deletion or information about how their data is handled.
                </p>

                <p>
                  Available account controls and the process for submitting
                  privacy requests should be described here once implemented and
                  verified.
                </p>

                <p>
                  For information about the planned account and data deletion
                  process, visit the{" "}
                  <Link
                    href="/data-deletion"
                    className="font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    Data Deletion page
                  </Link>
                  .
                </p>
              </PolicySection>

              {/* 10 Children */}
              <PolicySection
                id="childrens-privacy"
                number="10"
                title="Children's Privacy"
              >
                <p>
                  MyLife is a personal productivity application. Its intended
                  age group and minimum age requirements must be clearly
                  established before public release.
                </p>

                <p>
                  The application should not knowingly collect personal
                  information from children in circumstances where such
                  collection is not permitted by applicable law.
                </p>

                <p>
                  The final policy must specify the applicable age requirements
                  and the procedure for handling information that may have been
                  collected inappropriately.
                </p>
              </PolicySection>

              {/* 11 Third-party services */}
              <PolicySection
                id="third-party-services"
                number="11"
                title="Third-Party Services"
              >
                <p>
                  MyLife relies on third-party infrastructure and technical
                  services to operate certain parts of the application. Current
                  components include backend hosting, database hosting and email
                  delivery infrastructure.
                </p>

                <p>
                  Those providers may process information according to their own
                  terms, privacy policies and applicable agreements.
                </p>

                <p>
                  A complete list of relevant providers and links to their
                  privacy documentation should be added after the production
                  integrations have been reviewed.
                </p>
              </PolicySection>

              {/* 12 Changes */}
              <PolicySection
                id="policy-changes"
                number="12"
                title="Changes to This Policy"
              >
                <p>
                  This Privacy Policy may be updated to reflect changes to
                  MyLife, its features, its infrastructure or applicable legal
                  requirements.
                </p>

                <p>
                  When the policy is updated, the revised version should display
                  its updated date. Where required, users should be informed of
                  material changes through an appropriate notification method.
                </p>
              </PolicySection>

              {/* 13 Contact */}
              <PolicySection id="contact" number="13" title="Contact Us">
                <p>
                  If you have questions about this Privacy Policy or how
                  information is handled by MyLife, use the contact page to
                  submit an enquiry.
                </p>

                <div className="mt-6 rounded-xl border border-[#E9E7EF] bg-[#FAF9FC] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                      <MailIcon />
                    </div>

                    <div>
                      <p className="font-semibold text-foreground">
                        MyLife — Privacy Enquiries
                      </p>
                      <p className="mt-1 text-xs text-foreground-secondary">
                        Privacy-related questions and enquiries
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-foreground-secondary">
                    The responsible entity name and official privacy contact
                    details must be added before this policy is published.
                  </p>

                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Visit Contact
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </PolicySection>

              {/* Document note */}
              <div className="border-t border-border py-8">
                <p className="text-xs leading-6 text-foreground-muted">
                  This document is a working privacy-policy draft. It should be
                  reviewed against the actual MyLife product, service providers
                  and applicable laws before it is made publicly available.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =======================================================
          RELATED LEGAL PAGES
      ======================================================= */}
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
                href="/terms"
                className="group flex items-center justify-between rounded-2xl border border-[#E9E7EF] bg-white p-5 transition hover:border-brand/30 hover:shadow-md sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                    <FileText size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-foreground">
                      Terms and Conditions
                    </p>
                    <p className="mt-1 text-sm text-foreground-secondary">
                      Rules for using MyLife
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

function MailIcon() {
  return <FileText size={19} />;
}
