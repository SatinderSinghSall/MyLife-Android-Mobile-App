import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Code2,
  FileText,
  Info,
  Scale,
  ShieldCheck,
} from "lucide-react";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "website", title: "Website Technologies" },
  { id: "frameworks", title: "Frameworks and Libraries" },
  { id: "icons", title: "Icons and Visual Assets" },
  { id: "android", title: "Android Application" },
  { id: "backend", title: "Backend Technologies" },
  { id: "licence-notices", title: "Licence Notices" },
  { id: "trademarks", title: "Trademarks" },
  { id: "contact", title: "Contact Us" },
];

const websiteTechnologies = [
  {
    name: "Next.js",
    purpose: "Website framework and routing",
    licence: "Verify from installed package metadata",
  },
  {
    name: "React",
    purpose: "User interface library",
    licence: "Verify from installed package metadata",
  },
  {
    name: "TypeScript",
    purpose: "JavaScript development and type checking",
    licence: "Verify from installed package metadata",
  },
  {
    name: "Tailwind CSS",
    purpose: "Utility-first styling framework",
    licence: "Verify from installed package metadata",
  },
  {
    name: "Motion",
    purpose: "Animation and interaction library",
    licence: "Verify from installed package metadata",
  },
  {
    name: "Lucide React",
    purpose: "Interface icons",
    licence: "Verify from installed package metadata",
  },
  {
    name: "clsx",
    purpose: "Conditional class name utility",
    licence: "Verify from installed package metadata",
  },
  {
    name: "tailwind-merge",
    purpose: "Tailwind class conflict resolution",
    licence: "Verify from installed package metadata",
  },
  {
    name: "class-variance-authority",
    purpose: "Component variant management",
    licence: "Verify from installed package metadata",
  },
];

function LicenceSection({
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

export default function LicencesPage() {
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
              <span className="font-medium text-foreground">
                Third-Party Licences
              </span>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_350px] lg:gap-16">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  <Code2 size={15} />
                  Open-Source Acknowledgements
                </div>

                <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem]">
                  Built with
                  <br />
                  <span className="text-brand">great technology.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-foreground-secondary sm:text-lg">
                  MyLife uses third-party frameworks, libraries and tools to
                  support its development. This page provides information about
                  those technologies and their applicable licence notices.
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
                  <Scale size={23} />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-foreground">
                  Technology acknowledgements
                </h2>
                <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                  We aim to acknowledge third-party software and respect the
                  licence conditions that apply to the components used in
                  MyLife.
                </p>
                <div className="mt-6 space-y-4 border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <Code2 size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      Frameworks and libraries
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      Licence information
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-brand" />
                    <span className="text-sm font-medium text-foreground">
                      Third-party acknowledgements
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
                    Browse licence information.
                  </p>
                </div>
                <nav aria-label="Licence sections" className="p-3">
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
                    Questions about third-party software?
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
                  Licence verification
                </p>
                <p className="mt-2 text-xs leading-6 text-foreground-secondary">
                  The final notices must be checked against the actual
                  dependency lockfiles and distributed application packages.
                </p>
              </div>
            </aside>

            <article className="min-w-0 rounded-2xl border border-[#E9E7EF] bg-white px-5 shadow-sm sm:px-9 lg:px-12">
              <div className="border-b border-border py-7">
                <div className="flex items-start gap-3 rounded-xl border border-[#E9E3F7] bg-[#FAF8FF] p-4 sm:p-5">
                  <Info size={19} className="mt-0.5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Licence inventory notice
                    </p>
                    <p className="mt-1 text-sm leading-7 text-foreground-secondary">
                      This is an initial technology acknowledgement page. The
                      complete dependency list, exact licence identifiers,
                      copyright notices and required attribution text must be
                      generated from the actual project dependencies before
                      publication.
                    </p>
                  </div>
                </div>
              </div>

              <LicenceSection
                id="introduction"
                number="01"
                title="Introduction"
              >
                <p>
                  MyLife is developed using a combination of application
                  frameworks, software libraries and third-party development
                  tools.
                </p>
                <p>
                  These components may be distributed under open-source or other
                  licences. Their use is subject to the applicable licence terms
                  and notices.
                </p>
                <p>
                  This page is intended to acknowledge third-party software used
                  in the MyLife website and application. It does not mean that
                  the MyLife product itself is open source.
                </p>
              </LicenceSection>

              <LicenceSection
                id="website"
                number="02"
                title="Website Technologies"
              >
                <p>
                  The MyLife website is developed using the following
                  technologies. The table describes their roles; exact licence
                  details must be verified against the installed package
                  metadata.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E9E7EF]">
                  <table className="w-full min-w-[570px] text-left text-sm">
                    <thead className="bg-[#F8F6FF]">
                      <tr>
                        <th className="px-4 py-3 font-semibold text-foreground">
                          Technology
                        </th>
                        <th className="px-4 py-3 font-semibold text-foreground">
                          Purpose
                        </th>
                        <th className="px-4 py-3 font-semibold text-foreground">
                          Licence status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {websiteTechnologies.map((item) => (
                        <tr
                          key={item.name}
                          className="border-t border-[#ECEAF1]"
                        >
                          <td className="px-4 py-3 font-medium text-foreground">
                            {item.name}
                          </td>
                          <td className="px-4 py-3 text-foreground-secondary">
                            {item.purpose}
                          </td>
                          <td className="px-4 py-3 text-xs text-foreground-secondary">
                            {item.licence}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </LicenceSection>

              <LicenceSection
                id="frameworks"
                number="03"
                title="Frameworks and Libraries"
              >
                <p>
                  Third-party frameworks and libraries provide functionality
                  such as routing, rendering, styling, animation, icons and
                  component utilities.
                </p>
                <p>
                  Each distributed dependency must be checked for its package
                  name, version, licence identifier, copyright holder and
                  required notice text.
                </p>
                <p>
                  Transitive dependencies must also be included where their
                  licence terms require acknowledgement or distribution of
                  notices.
                </p>
              </LicenceSection>

              <LicenceSection
                id="icons"
                number="04"
                title="Icons and Visual Assets"
              >
                <p>
                  The website uses Lucide React for interface icons. The exact
                  version and applicable licence notice should be checked
                  against the installed package.
                </p>
                <p>
                  MyLife branding, application screenshots, original
                  illustrations and other project-created visual assets should
                  be distinguished from third-party assets.
                </p>
                <p>
                  Any externally sourced fonts, photographs, illustrations or
                  other media must be reviewed for attribution, usage and
                  redistribution requirements.
                </p>
              </LicenceSection>

              <LicenceSection
                id="android"
                number="05"
                title="Android Application"
              >
                <p>
                  The MyLife Android application is built with Kotlin and
                  Jetpack Compose.
                </p>
                <p>
                  The Android project may include AndroidX libraries, Jetpack
                  components, Kotlin libraries, networking tools, image
                  libraries and other dependencies.
                </p>
                <p>
                  The Android dependency inventory is not reproduced in this
                  initial website list. It must be generated from the Android
                  project's Gradle dependency information and checked against
                  the actual release package.
                </p>
              </LicenceSection>

              <LicenceSection
                id="backend"
                number="06"
                title="Backend Technologies"
              >
                <p>
                  The MyLife backend uses Node.js and Express and connects to
                  MongoDB.
                </p>
                <p>
                  The backend project may include additional packages for
                  authentication, validation, database access, email delivery,
                  logging and other services.
                </p>
                <p>
                  The exact backend dependency versions and licence notices must
                  be verified from the backend lockfile and package metadata
                  before publication.
                </p>
              </LicenceSection>

              <LicenceSection
                id="licence-notices"
                number="07"
                title="Licence Notices"
              >
                <p>
                  Where a third-party licence requires copyright notices,
                  licence text, attribution or other conditions, those
                  requirements should be included in the appropriate distributed
                  materials.
                </p>
                <p>
                  Applicable notices may need to accompany the website
                  distribution, Android application, backend distribution or
                  other relevant components.
                </p>
                <p>
                  For a complete and accurate inventory, the release process
                  should produce a third-party notices file from the dependency
                  manifests and lockfiles for all shipped components.
                </p>
              </LicenceSection>

              <LicenceSection id="trademarks" number="08" title="Trademarks">
                <p>
                  Third-party product names, company names and logos are the
                  property of their respective owners.
                </p>
                <p>
                  References to third-party technologies on this page are for
                  identification and acknowledgement purposes. They do not imply
                  sponsorship, endorsement or affiliation unless expressly
                  stated.
                </p>
                <p>
                  MyLife branding and project identity should not be interpreted
                  as ownership of third-party trademarks.
                </p>
              </LicenceSection>

              <LicenceSection id="contact" number="09" title="Contact Us">
                <p>
                  For questions about third-party software acknowledgements or
                  licence notices, contact MyLife through the website contact
                  page.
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
              </LicenceSection>

              <div className="border-t border-border py-8">
                <p className="text-xs leading-6 text-foreground-muted">
                  Working draft. This page is not a complete software bill of
                  materials or a substitute for reviewing the actual licence
                  terms of every distributed dependency and asset.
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
