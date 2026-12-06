import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Heart } from "lucide-react";

import { siteConfig } from "@/data/site";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "All features", href: "/features" },
      { label: "Dashboard", href: "/features/dashboard" },
      { label: "Tasks", href: "/features/tasks" },
      { label: "Reminders", href: "/features/reminders" },
      { label: "Calendar", href: "/features/calendar" },
      { label: "Finance", href: "/features/finance" },
      { label: "Goals", href: "/features/goals" },
      { label: "Habits", href: "/features/habits" },
      { label: "Notes", href: "/features/notes" },
      { label: "Journal", href: "/features/journal" },
      { label: "Documents", href: "/features/documents" },
      { label: "Screenshots", href: "/screenshots" },
      { label: "Download MyLife", href: "/download" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "About MyLife", href: "/about" },
      { label: "Project overview", href: "/project" },
      { label: "Developer", href: "/developer" },
      { label: "Technology", href: "/technology" },
      { label: "Architecture", href: "/architecture" },
      { label: "Development roadmap", href: "/roadmap" },
      { label: "Changelog", href: "/changelog" },
      { label: "Open source", href: "/open-source" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Frequently asked questions", href: "/faq" },
      { label: "Help center", href: "/help" },
      { label: "Support", href: "/support" },
      { label: "Contact", href: "/contact" },
      { label: "Send feedback", href: "/feedback" },
      { label: "Report an issue", href: "/report-issue" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Data deletion", href: "/data-deletion" },
      { label: "Cookie policy", href: "/cookie-policy" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Licenses", href: "/licenses" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#eae7ef] bg-white">
      {/* Main footer */}
      <div className="container">
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr] lg:gap-9 lg:py-[76px]">
          {/* Brand section */}
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="MyLife home"
              className="inline-flex items-center gap-3"
            >
              <Image
                src="/app-images/app-icon/app-icon.png"
                alt="MyLife app icon"
                width={48}
                height={48}
                className="size-11 rounded-[13px] object-cover shadow-[0_2px_8px_rgba(35,25,60,0.12)] sm:size-12"
              />

              <span className="text-[24px] font-bold tracking-[-0.9px] text-[#211c2c]">
                {siteConfig.name}
                <span className="text-[#7654e8]">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-[340px] text-[14px] leading-[1.9] text-[#716b7b]">
              Your personal space for everyday organization. Bring your tasks,
              reminders, finances, goals, habits, notes, journal and documents
              together with MyLife.
            </p>

            <Link
              href="/features"
              className="group mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#302a3b] transition-colors hover:text-[#7654e8]"
            >
              Explore MyLife
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            {/* Download card */}
            <div className="mt-9 rounded-2xl border border-[#ece7f5] bg-[#faf9fd] p-4">
              <p className="text-[13px] font-semibold text-[#302a3b]">
                Make room for what matters.
              </p>
              <p className="mt-1.5 text-xs leading-5 text-[#898293]">
                Discover the MyLife personal workspace.
              </p>

              <Link
                href="/download"
                className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-[#7654e8] transition-colors hover:text-[#6240d0]"
              >
                Get MyLife
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Link groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[13px] font-bold tracking-[0.02em] text-[#282231]">
                {group.title}
              </h3>

              <ul className="mt-5 space-y-3.5">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex text-[13px] leading-5 text-[#716b7b] transition-colors duration-200 hover:translate-x-0.5 hover:text-[#7654e8]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom footer */}
      <div className="border-t border-[#ece9f1]">
        <div className="container">
          <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-[12px] leading-5 text-[#8c8597] sm:text-left">
              © 2026 {siteConfig.name}. All rights reserved.
            </p>

            <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
              <Link
                href="/privacy-policy"
                className="text-[12px] text-[#8c8597] transition-colors hover:text-[#7654e8]"
              >
                Privacy
              </Link>

              <Link
                href="/terms"
                className="text-[12px] text-[#8c8597] transition-colors hover:text-[#7654e8]"
              >
                Terms
              </Link>

              <p className="inline-flex items-center gap-1.5 text-[12px] text-[#8c8597]">
                Made with
                <Heart size={13} className="fill-[#e75b78] text-[#e75b78]" />
                by {siteConfig.author}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
