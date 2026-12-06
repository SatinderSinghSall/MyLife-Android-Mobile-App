import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  FileText,
  Info,
  LockKeyhole,
  ShieldCheck,
  Trash2,
  UserRoundX,
} from "lucide-react";

const sections = [
  { id: "overview", title: "Overview" },
  { id: "information-deleted", title: "Information That May Be Deleted" },
  { id: "before-deletion", title: "Before You Request Deletion" },
  { id: "how-to-request", title: "How to Request Deletion" },
  { id: "verification", title: "Request Verification" },
  { id: "what-happens", title: "What Happens After a Request" },
  { id: "retention", title: "Data Retention and Backups" },
  { id: "exceptions", title: "Information That May Be Retained" },
  { id: "contact", title: "Contact and Assistance" },
];

const deletionItems = [
  "Account information and associated profile details.",
  "Tasks, reminders and calendar events.",
  "Financial records and transaction information.",
  "Goals, habits and progress information.",
  "Notes and journal entries.",
  "Documents and associated file information.",
];

const preparationItems = [
  "Review and save any information you may need later.",
  "Download or keep independent copies of important documents.",
  "Check financial records and other personal information.",
  "Understand that deleted information may not be recoverable.",
  "Make sure you can access the email address associated with your account.",
];

function DeletionSection({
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

export default function DataDeletionPage() {
  return (
    <main className="min-h-screen bg-[#F7F7FA]">
      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative overflow-hidden border-b border-[#EAE6F2] bg-[#F8F6FF]">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl py-10 sm:py-14 lg:py-16">
            <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-foreground-secondary">
              <Link href="/" className="transition hover:text-brand">
                Home
              </Link>
              <ChevronRight size={14} />
              <span>Legal</span>
              <ChevronRight size={14} />
              <span className="font-medium text-foreground">Data Deletion</span>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_350px] lg:gap-16">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  <ShieldCheck size={15} />
                  Your Data, Your Choices
                </div>

                <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem]">
                  Your data.
                  <br />
                  <span className="text-brand">Your decision.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                  Learn how to request deletion of your MyLife account and
                  associated personal information, what may be affected and what
                  you should know before proceeding.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm text-foreground-secondary">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={16} className="text-brand" />
                    Last updated: 06/12/2026
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <FileText size={16} className="text-brand" />9 sections
                  </span>
                </div>
              </div>

              {/* Hero panel */}
              <div className="rounded-2xl border border-[#E9E3F7] bg-white p-6 shadow-[0_18px_55px_-35px_rgba(70,45,150,0.25)] sm:p-7">
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                  <UserRoundX size={23} />
                </div>

                <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                  Account deletion
                </h2>

                <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                  Understand the account deletion process before requesting the
                  removal of your personal information.
                </p>

                <div className="mt-6 space-y-4 border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <Trash2 size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Account and content deletion
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <ShieldCheck size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Request verification
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0EBFF] text-brand">
                      <LockKeyhole size={17} />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Data handling information
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MAIN DOCUMENT
      ===================================================== */}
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
                    Browse data deletion information.
                  </p>
                </div>

                <nav aria-label="Data deletion sections" className="p-3">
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
                    Need help understanding your data?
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
                  <ShieldCheck size={19} />
                  <p className="text-sm font-semibold">Protect your account</p>
                </div>

                <p className="mt-2 text-xs leading-6 text-foreground-secondary">
                  Never share your password, OTP or authentication tokens when
                  making a support request.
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

            {/* Main document */}
            <article className="min-w-0 rounded-2xl border border-[#E9E7EF] bg-white px-5 shadow-sm sm:px-9 lg:px-12">
              {/* Draft notice */}
              <div className="border-b border-border py-7">
                <div className="flex items-start gap-3 rounded-xl border border-[#E9E3F7] bg-[#FAF8FF] p-4 sm:p-5">
                  <Info size={19} className="mt-0.5 shrink-0 text-brand" />

                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Data deletion information
                    </p>

                    <p className="mt-1 text-sm leading-7 text-foreground-secondary">
                      This page explains the intended deletion process. The
                      automated account deletion workflow and request-handling
                      arrangements must be implemented and verified before these
                      instructions are treated as an operational service.
                    </p>
                  </div>
                </div>
              </div>

              {/* 01 Overview */}
              <DeletionSection id="overview" number="01" title="Overview">
                <p>
                  MyLife allows users to manage personal productivity
                  information through features such as tasks, reminders,
                  calendar events, financial records, goals, habits, notes,
                  journal entries and documents.
                </p>

                <p>
                  You may wish to delete your account and associated information
                  if you no longer want to use MyLife.
                </p>

                <p>
                  Account deletion is intended to remove the account and
                  associated personal information, subject to applicable legal
                  obligations and any information that must legitimately be
                  retained.
                </p>

                <p>
                  The exact deletion scope, processing procedure and completion
                  timeline must be confirmed against the implemented backend
                  before publication.
                </p>
              </DeletionSection>

              {/* 02 Information deleted */}
              <DeletionSection
                id="information-deleted"
                number="02"
                title="Information That May Be Deleted"
              >
                <p>
                  A completed account deletion process may include removal of
                  information associated with your account, such as:
                </p>

                <ul className="space-y-3">
                  {deletionItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-brand"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Other account-associated records may also be included
                  depending on the database structure, storage configuration and
                  deletion implementation.
                </p>
              </DeletionSection>

              {/* 03 Before deletion */}
              <DeletionSection
                id="before-deletion"
                number="03"
                title="Before You Request Deletion"
              >
                <p>
                  Account deletion may permanently remove information that you
                  have entered or stored in MyLife. Consider the following
                  before proceeding:
                </p>

                <div className="rounded-xl border border-[#E9E7EF] bg-[#FAF9FC] p-5 sm:p-6">
                  <p className="font-semibold text-foreground">
                    Before you continue
                  </p>

                  <ul className="mt-5 space-y-4">
                    {preparationItems.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2
                          size={17}
                          className="mt-1 shrink-0 text-brand"
                        />
                        <span className="text-sm leading-7 text-foreground-secondary">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p>
                  Deletion may be irreversible once the relevant information has
                  been permanently removed.
                </p>
              </DeletionSection>

              {/* 04 Request */}
              <DeletionSection
                id="how-to-request"
                number="04"
                title="How to Request Deletion"
              >
                <p>
                  The intended account deletion process is to allow users to
                  submit a request and verify that they control the account
                  concerned.
                </p>

                <p>
                  Until an automated deletion feature or verified
                  request-handling channel is available, this website does not
                  provide a functioning deletion submission mechanism.
                </p>

                <div className="rounded-xl border border-[#E9E3F7] bg-[#FAF8FF] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                      <UserRoundX size={20} />
                    </div>

                    <div>
                      <p className="font-semibold text-foreground">
                        Account deletion requests
                      </p>
                      <p className="mt-1 text-xs text-foreground-secondary">
                        Request process requires implementation
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-foreground-secondary">
                    The official request channel and responsible contact details
                    must be provided here once the deletion workflow is
                    implemented.
                  </p>
                </div>
              </DeletionSection>

              {/* 05 Verification */}
              <DeletionSection
                id="verification"
                number="05"
                title="Request Verification"
              >
                <p>
                  A deletion request should be verified to help prevent
                  unauthorised individuals from deleting someone else's account.
                </p>

                <p>
                  Verification may involve confirming access to the email
                  address associated with the account or using another
                  appropriate account verification method.
                </p>

                <p>
                  The actual verification process must be defined and
                  implemented before users are instructed to rely on it.
                </p>

                <p>
                  Never send your password, OTP, refresh token or other
                  authentication credentials in a deletion request.
                </p>
              </DeletionSection>

              {/* 06 What happens */}
              <DeletionSection
                id="what-happens"
                number="06"
                title="What Happens After a Request"
              >
                <p>
                  Once a valid deletion request has been received through an
                  operational request channel, it should be reviewed and
                  processed in accordance with applicable law and the published
                  deletion procedure.
                </p>

                <p>
                  Depending on the implemented workflow, processing may include:
                </p>

                <ul className="list-disc space-y-2 pl-6 marker:text-brand">
                  <li>Verifying the account owner's identity.</li>
                  <li>Identifying account-associated information.</li>
                  <li>Deleting eligible database records.</li>
                  <li>Handling uploaded files and related metadata.</li>
                  <li>
                    Addressing applicable backup and retention requirements.
                  </li>
                  <li>
                    Providing confirmation where an appropriate channel exists.
                  </li>
                </ul>

                <p>
                  No fixed processing time is promised by this draft. A
                  realistic timeline should be added once the operational
                  procedure has been established.
                </p>
              </DeletionSection>

              {/* 07 Retention */}
              <DeletionSection
                id="retention"
                number="07"
                title="Data Retention and Backups"
              >
                <p>
                  Certain records may remain in backups or operational systems
                  for a limited period after deletion from the primary
                  application database.
                </p>

                <p>
                  The retention period and eventual removal of those records
                  depend on the relevant storage provider, backup configuration
                  and deletion procedures.
                </p>

                <p>
                  The actual backup retention arrangements must be verified
                  before a specific deletion completion timeline is published.
                </p>
              </DeletionSection>

              {/* 08 Exceptions */}
              <DeletionSection
                id="exceptions"
                number="08"
                title="Information That May Be Retained"
              >
                <p>
                  Some information may need to be retained where required or
                  permitted by applicable law, for example to meet legal
                  obligations, resolve disputes, establish or defend legal
                  claims or maintain necessary security records.
                </p>

                <p>
                  Any retained information should be limited to the relevant
                  purpose and handled in accordance with applicable
                  requirements.
                </p>

                <p>
                  The specific categories and retention periods must be
                  documented in the final Privacy Policy and deletion procedure.
                </p>
              </DeletionSection>

              {/* 09 Contact */}
              <DeletionSection
                id="contact"
                number="09"
                title="Contact and Assistance"
              >
                <p>
                  If you have questions about the intended account deletion
                  process or the information associated with your MyLife
                  account, you can visit the contact page.
                </p>

                <div className="mt-6 rounded-xl border border-[#E9E7EF] bg-[#FAF9FC] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                      <FileText size={19} />
                    </div>

                    <div>
                      <p className="font-semibold text-foreground">
                        MyLife — Data and Privacy Enquiries
                      </p>

                      <p className="mt-1 text-xs text-foreground-secondary">
                        Questions about account information
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-foreground-secondary">
                    The official privacy contact details and operational
                    deletion request channel must be added before publication.
                  </p>

                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Visit Contact
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </DeletionSection>

              {/* Document note */}
              <div className="border-t border-border py-8">
                <p className="text-xs leading-6 text-foreground-muted">
                  This page is a working data deletion information draft. The
                  deletion workflow, request channel, retention periods and
                  applicable legal requirements must be verified before this
                  page is published as an operational instruction.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================
          RELATED PAGES
      ===================================================== */}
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
                      How personal information is handled
                    </p>
                  </div>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-foreground-muted transition group-hover:translate-x-1 group-hover:text-brand"
                />
              </Link>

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
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
