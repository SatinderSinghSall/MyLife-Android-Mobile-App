import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Heart,
  LayoutDashboard,
  ListChecks,
  ShieldCheck,
  Smartphone,
  Wallet,
  Target,
  Bell,
  CircleHelp,
  ArrowDownToLine,
  BadgeCheck,
  Bug,
  Cookie,
  LifeBuoy,
  LockKeyhole,
  Mail,
  MessageSquare,
  Scale,
  Trash2,
} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Personal dashboard",
    description:
      "Get a clear overview of your everyday activities in one place.",
  },
  {
    icon: ListChecks,
    title: "Task management",
    description:
      "Organise responsibilities, manage priorities and track your work.",
  },
  {
    icon: Bell,
    title: "Reminders",
    description:
      "Keep important tasks, appointments and activities on your radar.",
  },
  {
    icon: CalendarDays,
    title: "Calendar and events",
    description: "Bring your schedule and upcoming events together.",
  },
  {
    icon: Wallet,
    title: "Expense tracking",
    description: "Record income and expenses and understand your finances.",
  },
  {
    icon: Target,
    title: "Goals and habits",
    description: "Track your progress and build consistent everyday routines.",
  },
  {
    icon: FileText,
    title: "Notes and documents",
    description: "Keep useful information and important files organised.",
  },
  {
    icon: Heart,
    title: "Personal journal",
    description: "Make space for thoughts, reflections and everyday moments.",
  },
];

const faqs = [
  {
    question: "Where can I download MyLife?",
    answer:
      "The official Google Play Store download link will be published on this page when the application is publicly available.",
  },
  {
    question: "Which platform is MyLife built for?",
    answer:
      "MyLife is being developed as an Android application using Kotlin and Jetpack Compose.",
  },
  {
    question: "What can I do with MyLife?",
    answer:
      "MyLife brings together tasks, reminders, calendar events, expense tracking, goals, habits, notes, journal entries and document management.",
  },
  {
    question: "Is MyLife free to use?",
    answer:
      "Pricing and availability details will be confirmed when the public release is announced.",
  },
  {
    question: "How can I get help?",
    answer:
      "Visit the Help Centre, browse frequently asked questions or contact the MyLife team through the website.",
  },
];

const previewScreens = [
  {
    src: "/app-images/app-screenshots/app-features-screen/dashboard/dashboard-screen-2.jpg",
    title: "Dashboard",
    description: "Your daily overview",
  },
  {
    src: "/app-images/app-screenshots/app-features-screen/tasks/tasks-screen-2.jpg",
    title: "Tasks",
    description: "Stay on top of your work",
  },
  {
    src: "/app-images/app-screenshots/app-features-screen/finance/finance-screen-1.jpg",
    title: "Finance",
    description: "Understand your spending",
  },
  {
    src: "/app-images/app-screenshots/app-features-screen/goals/goal-screen-1.jpg",
    title: "Goals",
    description: "Keep moving forward",
  },
];

function AppIcon({ size = 42 }: { size?: number }) {
  return (
    <Image
      src="/app-images/app-icon/app-icon.png"
      alt="MyLife app icon"
      width={size}
      height={size}
      className="rounded-xl"
    />
  );
}

{
  /* =========================================
    BETA DOWNLOAD + OFFICIAL RESOURCES
========================================= */
}

const supportLinks = [
  {
    title: "Frequently asked questions",
    description: "Find answers to common questions about MyLife.",
    href: "/faq",
    icon: CircleHelp,
  },
  {
    title: "Help center",
    description: "Guides and help with using the application.",
    href: "/help",
    icon: LifeBuoy,
  },
  {
    title: "Contact support",
    description: "Get assistance from the MyLife team.",
    href: "/support",
    icon: MessageSquare,
  },
  {
    title: "Contact us",
    description: "Questions, enquiries and general communication.",
    href: "/contact",
    icon: Mail,
  },
  {
    title: "Send feedback",
    description: "Share ideas and suggestions with us.",
    href: "/feedback",
    icon: MessageSquare,
  },
  {
    title: "Report an issue",
    description: "Report bugs, errors or unexpected behaviour.",
    href: "/report-issue",
    icon: Bug,
  },
];

const legalLinks = [
  {
    title: "Privacy policy",
    description: "Learn how MyLife handles your information.",
    href: "/privacy-policy",
    icon: LockKeyhole,
  },
  {
    title: "Terms of service",
    description: "Understand the terms of using MyLife.",
    href: "/terms",
    icon: FileText,
  },
  {
    title: "Data deletion",
    description: "Learn how to request deletion of your data.",
    href: "/data-deletion",
    icon: Trash2,
  },
  {
    title: "Cookie policy",
    description: "Learn about cookies and website usage.",
    href: "/cookie-policy",
    icon: Cookie,
  },
  {
    title: "Disclaimer",
    description: "Important information about using MyLife.",
    href: "/disclaimer",
    icon: ShieldCheck,
  },
  {
    title: "Open-source licenses",
    description: "Third-party software and license notices.",
    href: "/licenses",
    icon: Scale,
  },
];

function DownloadAndResourcesSections() {
  return (
    <>
      {/* =========================================
          BETA DOWNLOAD SECTION
      ========================================= */}
      <section className="border-y border-[#E8E3F0] bg-[#F8F7FC]">
        <div className="container section-padding py-5 sm:py-7 lg:py-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid overflow-hidden rounded-2xl border border-[#E5DFF0] bg-white shadow-[0_8px_35px_rgba(44,29,75,0.06)] md:grid-cols-[1.45fr_0.85fr]">
              {/* MAIN DOWNLOAD CONTENT */}
              <div className="relative overflow-hidden p-5 sm:p-7 lg:p-9">
                {/* Subtle decorative accent */}
                <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-[#F3EEFF] blur-3xl" />

                <div className="relative">
                  {/* Status */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#F0EBFF] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#7046E8]">
                      <span className="size-2 rounded-full bg-[#16A779]" />
                      Google Play · Closed testing
                    </span>

                    <span className="rounded-full border border-[#EAE7F0] bg-white px-3 py-1.5 text-xs font-medium text-[#898397]">
                      Early access
                    </span>
                  </div>

                  {/* Heading */}
                  <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-[1.12] tracking-[-0.04em] text-[#211D2C] sm:text-4xl lg:text-[46px]">
                    Be among the first to experience{" "}
                    <span className="text-[#7046E8]">MyLife.</span>
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[#716C80] sm:text-base">
                    MyLife is currently in the closed-testing phase on Google
                    Play Console. Our invited testers and early users are
                    exploring the app, testing its features, reporting issues
                    and helping us make MyLife better before the public release.
                  </p>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[#716C80] sm:text-base">
                    While we prepare for wider Google Play availability, Android
                    users can get early access by downloading the MyLife APK
                    directly from this official website.
                  </p>

                  {/* Download actions */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href="/downloads/mylife-beta.apk"
                      download
                      className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#7046E8] px-6 py-3.5 text-sm font-bold text-white shadow-[0_5px_15px_rgba(112,70,232,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#5D36CF] hover:shadow-[0_8px_22px_rgba(112,70,232,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7046E8] focus-visible:ring-offset-2"
                    >
                      <ArrowDownToLine size={20} />
                      Download MyLife APK
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </a>

                    <Link
                      href="/screenshots"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#E5E0ED] bg-white px-5 py-3.5 text-sm font-semibold text-[#302B3C] transition hover:border-[#BBA9F0] hover:bg-[#F9F7FF] hover:text-[#7046E8]"
                    >
                      <Smartphone size={19} />
                      Explore app screenshots
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>

                  {/* Availability notice */}
                  <div className="mt-5 flex items-start gap-2.5 border-t border-[#EEEAF3] pt-4">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#16A779]"
                    />

                    <p className="text-xs leading-5 text-[#898397] sm:text-sm">
                      The official Google Play download link will be published
                      here once MyLife becomes publicly available to everyone.
                    </p>
                  </div>
                </div>
              </div>

              {/* DOWNLOAD SAFETY PANEL */}
              <div className="border-t border-[#EAE7F0] bg-[#FAF9FD] p-5 sm:p-7 md:border-l md:border-t-0 lg:p-8">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#EDE8FF] text-[#7046E8]">
                    <ShieldCheck size={27} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-[#292434]">
                      Download safely
                    </h3>
                    <p className="mt-1 text-xs text-[#898397] sm:text-sm">
                      Important information before installing
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#E9F8F1] text-[#139B68]">
                      <BadgeCheck size={21} />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#302B3C]">
                        Official download source
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-[#777184] sm:text-sm">
                        Download MyLife only from this official website. Avoid
                        unofficial mirrors and modified APK files.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#E9F8F1] text-[#139B68]">
                      <ShieldCheck size={21} />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#302B3C]">
                        Original MyLife package
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-[#777184] sm:text-sm">
                        The APK is intended to be the original MyLife Android
                        application package, not a third-party installer.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#F0EBFF] text-[#7046E8]">
                      <Smartphone size={21} />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#302B3C]">
                        Android installation
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-[#777184] sm:text-sm">
                        Android may display an installation warning for apps
                        downloaded outside Google Play. Review the source and
                        requested permissions before proceeding.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Security disclaimer */}
                <div className="mt-6 rounded-xl border border-[#E6E0F0] bg-white p-4">
                  <div className="flex items-center gap-2">
                    <LockKeyhole size={16} className="text-[#7046E8]" />
                    <p className="text-xs font-bold text-[#302B3C]">
                      A note about security
                    </p>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-[#898397]">
                    We take care to distribute the intended MyLife build.
                    However, no downloaded file can be guaranteed completely
                    free from security risks. Keep Google Play Protect enabled
                    and use the public Google Play release when available.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SUPPORT & LEGAL RESOURCES
      ========================================= */}
      <section className="bg-white">
        <div className="container section-padding py-5 sm:py-7 lg:py-8">
          <div className="mx-auto max-w-6xl">
            {/* SECTION HEADING */}
            <div className="mb-5 flex flex-col gap-3 border-b border-[#EAE7F0] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7046E8]">
                  OFFICIAL MYLIFE RESOURCES
                </p>

                <h2 className="mt-2 text-3xl font-bold leading-tight tracking-[-0.04em] text-[#211D2C] sm:text-4xl lg:text-[42px]">
                  Help, support & transparency.
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#777184] sm:text-base">
                  Everything you need to get help, share feedback and understand
                  how MyLife works.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex w-fit shrink-0 items-center gap-2 pb-1 text-sm font-bold text-[#7046E8] transition hover:text-[#5530C5]"
              >
                Get in touch
                <ArrowUpRight size={18} />
              </Link>
            </div>

            {/* SUPPORT AND LEGAL PANELS */}
            <div className="grid gap-4 lg:grid-cols-2">
              {/* SUPPORT */}
              <div className="overflow-hidden rounded-2xl border border-[#E7E1EF] bg-[#FCFBFE]">
                <div className="flex items-center gap-4 border-b border-[#EAE7F0] px-5 py-5 sm:px-6">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#EEE8FF] text-[#7046E8]">
                    <LifeBuoy size={29} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#292434] sm:text-2xl">
                      Support & assistance
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-[#898397] sm:text-sm">
                      Need a hand? Find the right help here.
                    </p>
                  </div>
                </div>

                <div className="grid gap-2 p-3 sm:grid-cols-2 sm:gap-2.5 sm:p-4">
                  {supportLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex min-h-[94px] min-w-0 items-center gap-3 rounded-xl border border-transparent bg-white px-3.5 py-3 transition duration-200 hover:border-[#D8CCF7] hover:bg-[#F6F2FF] hover:shadow-sm sm:px-4"
                      >
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F0EBFF] text-[#7955DE] transition duration-200 group-hover:bg-[#7046E8] group-hover:text-white">
                          <Icon size={23} strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="block text-sm font-bold leading-5 text-[#302B3C] sm:text-[15px]">
                            {item.title}
                          </span>

                          <span className="mt-1 block text-xs leading-[1.5] text-[#898397]">
                            {item.description}
                          </span>
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-[#B5AEC1] transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7046E8]"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* LEGAL */}
              <div className="overflow-hidden rounded-2xl border border-[#E7E1EF] bg-[#FCFBFE]">
                <div className="flex items-center gap-4 border-b border-[#EAE7F0] px-5 py-5 sm:px-6">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#EEE8FF] text-[#7046E8]">
                    <Scale size={29} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#292434] sm:text-2xl">
                      Legal & privacy
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-[#898397] sm:text-sm">
                      Your information, rights and important policies.
                    </p>
                  </div>
                </div>

                <div className="grid gap-2 p-3 sm:grid-cols-2 sm:gap-2.5 sm:p-4">
                  {legalLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex min-h-[94px] min-w-0 items-center gap-3 rounded-xl border border-transparent bg-white px-3.5 py-3 transition duration-200 hover:border-[#D8CCF7] hover:bg-[#F6F2FF] hover:shadow-sm sm:px-4"
                      >
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F0EBFF] text-[#7955DE] transition duration-200 group-hover:bg-[#7046E8] group-hover:text-white">
                          <Icon size={23} strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="block text-sm font-bold leading-5 text-[#302B3C] sm:text-[15px]">
                            {item.title}
                          </span>

                          <span className="mt-1 block text-xs leading-[1.5] text-[#898397]">
                            {item.description}
                          </span>
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-[#B5AEC1] transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7046E8]"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* IMPORTANT POLICY NOTICE */}
            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#E8E3F0] bg-[#F9F8FC] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#EEE8FF] text-[#7046E8]">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#302B3C]">
                    Your privacy matters.
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#898397] sm:text-sm">
                    Please review our Privacy Policy and Terms of Service before
                    creating an account or using MyLife.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-4 pl-12 sm:pl-0">
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#7046E8] transition hover:text-[#5530C5] hover:underline sm:text-sm"
                >
                  Privacy policy
                  <ArrowUpRight size={14} />
                </Link>

                <Link
                  href="/terms"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#7046E8] transition hover:text-[#5530C5] hover:underline sm:text-sm"
                >
                  Terms of service
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* =========================================
          PREMIUM DOWNLOAD HERO
      ========================================= */}
      <section className="relative overflow-hidden border-b border-[#ECEAF2] bg-[#FAF9FF]">
        <div className="container">
          <div className="mx-auto grid max-w-6xl items-center gap-9 py-8 sm:gap-12 sm:py-11 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:py-12">
            {/* Left content */}
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E7E0FC] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand shadow-sm">
                <Smartphone size={14} />
                MyLife for Android
              </div>

              <h1 className="mt-5 text-[2.7rem] font-semibold leading-[1.08] tracking-[-0.05em] text-[#211D2C] sm:text-5xl lg:text-[3.75rem]">
                Make room for
                <br />
                <span className="text-brand">what matters.</span>
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#686477] sm:text-base sm:leading-8">
                One place for the things that make up your everyday life.
                Organise tasks, manage reminders, track expenses, build habits
                and keep important information together with MyLife.
              </p>

              {/* Download actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div
                  aria-disabled="true"
                  className="inline-flex min-h-[54px] cursor-not-allowed items-center gap-3 rounded-xl bg-[#292530] px-5 py-2.5 text-white shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-7 shrink-0"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M3.7 2.3c-.4.4-.7 1-.7 1.8v15.8c0 .8.3 1.4.7 1.8L13 12 3.7 2.3Z" />
                    <path d="m15.2 14.2-11.5 7.5c.5.3 1.2.3 1.9-.1l12.8-7.3-3.2-.1Z" />
                    <path d="m18.4 9.8-12.8-7.3c-.7-.4-1.4-.4-1.9-.1l11.5 7.5 3.2-.1Z" />
                    <path d="m20.1 10.8-3.5-2-3.8 3.2 3.8 3.2 3.5-2c1.2-.7 1.2-1.7 0-2.4Z" />
                  </svg>
                  <span className="text-left">
                    <span className="block text-[9px] font-medium uppercase tracking-wider text-white/65">
                      Coming soon
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold">
                      Google Play
                    </span>
                  </span>
                </div>

                <Link
                  href="/screenshots"
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-xl border border-[#E3DDEC] bg-white px-5 text-sm font-semibold text-[#292434] transition hover:border-brand/40 hover:text-brand"
                >
                  Explore app screens
                  <ArrowUpRight size={17} />
                </Link>
              </div>

              <p className="mt-3 text-xs leading-5 text-[#898497]">
                The official download link will be available after release.
              </p>

              {/* Trust details */}
              <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#E8E3F0] pt-5">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#696477]">
                  <CheckCircle2 size={15} className="text-brand" />
                  Built for Android
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#696477]">
                  <ShieldCheck size={15} className="text-brand" />
                  Email-based accounts
                </span>
              </div>
            </div>

            {/* Right app preview */}
            <div className="relative mx-auto w-full max-w-[295px] lg:max-w-[320px]">
              <div className="absolute -inset-8 rounded-full bg-[#E9E1FF]/70 blur-3xl" />

              <div className="relative rounded-[30px] border border-[#E7E1F0] bg-white p-2.5 shadow-[0_22px_65px_rgba(42,29,78,0.13)]">
                <div className="overflow-hidden rounded-[21px] bg-[#F4F1F9]">
                  <div className="flex items-center justify-between border-b border-[#EAE5F1] bg-white px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <AppIcon size={27} />
                      <span className="text-sm font-bold text-[#282333]">
                        MyLife
                      </span>
                    </div>
                    <span className="text-[10px] font-medium text-[#918A9E]">
                      App preview
                    </span>
                  </div>

                  <div className="relative aspect-[9/17] w-full">
                    <Image
                      src="/app-images/app-screenshots/app-features-screen/dashboard/dashboard-screen-2.jpg"
                      alt="MyLife Android dashboard interface"
                      fill
                      priority
                      sizes="(max-width: 768px) 80vw, 320px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Floating label */}
              <div className="absolute -bottom-4 -left-5 rounded-xl border border-[#EAE5F1] bg-white px-3.5 py-3 shadow-[0_8px_25px_rgba(35,25,60,0.10)] sm:-left-8">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                    <Smartphone size={17} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#282333]">
                      MyLife Android
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#858093]">
                      Your everyday companion
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DownloadAndResourcesSections />

      {/* =========================================
          PRODUCT INTRODUCTION
      ========================================= */}
      <section className="border-b border-[#ECEAF2] bg-white py-12 sm:py-16">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Everything in one place
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#211D2C] sm:text-4xl">
                A simpler way to organise your life.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#777184] sm:text-base">
                MyLife brings together useful tools for managing everyday
                responsibilities without constantly switching between different
                applications.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="group rounded-2xl border border-[#EAE7F0] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_12px_30px_rgba(50,35,90,0.07)]"
                  >
                    <div className="flex size-11 items-center justify-center rounded-xl bg-[#F2EEFF] text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Icon size={20} />
                    </div>

                    <h3 className="mt-5 text-base font-semibold text-[#292434]">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#777184]">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <Link
              href="/features"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
            >
              Explore all MyLife features
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================
          GETTING STARTED
      ========================================= */}
      <section className="bg-[#FAF9FC] py-12 sm:py-16">
        <div className="container section-padding">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Getting started
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#211D2C] sm:text-4xl">
                Your journey with MyLife.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#777184] sm:text-base">
                The official download link and installation instructions will be
                available when the public Android release is ready.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#E8E1FC] bg-white px-4 py-3 text-sm font-semibold text-brand">
                <Download size={17} />
                Public release coming soon
              </div>
            </div>

            <div className="space-y-3">
              {[
                {
                  number: "01",
                  title: "Visit the official download page",
                  description:
                    "Use the Google Play Store link published on this website when it becomes available.",
                },
                {
                  number: "02",
                  title: "Install MyLife",
                  description:
                    "Follow the installation instructions provided through the official distribution channel.",
                },
                {
                  number: "03",
                  title: "Create your account",
                  description:
                    "Follow the application's account registration and email verification process.",
                },
                {
                  number: "04",
                  title: "Start organising",
                  description:
                    "Explore the available tools and organise your everyday activities.",
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="flex gap-4 rounded-2xl border border-[#EAE7F0] bg-white p-5 transition hover:border-brand/25 hover:shadow-sm"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F0EBFF] text-xs font-bold text-brand">
                    {step.number}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#292434] sm:text-base">
                      {step.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#777184]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          APP SCREENSHOTS
      ========================================= */}
      <section className="border-y border-[#ECEAF2] bg-white py-12 sm:py-16">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  Inside MyLife
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#211D2C] sm:text-4xl">
                  See the app in action.
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-[#777184]">
                  Explore actual application screenshots and discover the MyLife
                  interface.
                </p>
              </div>

              <Link
                href="/screenshots"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
              >
                View all screenshots
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
              {previewScreens.map((screen) => (
                <Link
                  key={screen.title}
                  href="/screenshots"
                  className="group overflow-hidden rounded-2xl border border-[#EAE7F0] bg-white p-2 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg sm:p-2.5"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-[#F3F1F7]">
                    <Image
                      src={screen.src}
                      alt={`MyLife ${screen.title} screenshot`}
                      fill
                      sizes="(max-width: 640px) 45vw, 25vw"
                      className="object-contain transition duration-500 group-hover:scale-[1.025]"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 px-2 py-3">
                    <div>
                      <p className="text-sm font-semibold text-[#292434]">
                        {screen.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[#858093]">
                        {screen.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-[#9690A2] transition group-hover:text-brand"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          FREQUENTLY ASKED QUESTIONS
      ========================================= */}
      <section className="bg-[#FAF9FC] py-12 sm:py-16">
        <div className="container section-padding">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#F0EBFF] text-brand">
                <CircleHelp size={22} />
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Frequently asked questions
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#211D2C] sm:text-4xl">
                Before you download.
              </h2>
            </div>

            <div className="mt-9 divide-y divide-[#ECEAF2] rounded-2xl border border-[#EAE7F0] bg-white px-5 sm:px-7">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#292434] marker:hidden">
                    {faq.question}

                    <ChevronDown
                      size={18}
                      className="shrink-0 text-[#898397] transition group-open:rotate-180"
                    />
                  </summary>

                  <p className="mt-3 max-w-3xl text-sm leading-7 text-[#777184]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-7 text-center">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
              >
                Visit the Help Centre
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          FINAL CALL TO ACTION
      ========================================= */}
      <section className="border-t border-[#ECEAF2] bg-white py-12 sm:py-16">
        <div className="container section-padding">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#E8E1F8] bg-[#F8F6FF] px-6 py-11 text-center sm:px-12 sm:py-14">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
              <AppIcon size={38} />
            </div>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-[#211D2C] sm:text-4xl">
              Your everyday organisation starts here.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777184] sm:text-base">
              Discover the MyLife project, explore its features and follow the
              progress towards the Android release.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/roadmap"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                View development roadmap
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#E7E4ED] bg-white px-6 text-sm font-semibold text-[#292434] transition hover:border-brand/30 hover:text-brand"
              >
                Contact MyLife
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
