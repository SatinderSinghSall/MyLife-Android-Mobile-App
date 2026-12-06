"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { mainNavigation } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#eae7ef] bg-white">
      {/* Main navbar */}
      <div className="container">
        <div className="flex h-[76px] items-center justify-between gap-4 sm:h-[82px] lg:h-[88px]">
          {/* Brand */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            aria-label="MyLife home"
            className="group flex shrink-0 items-center gap-3"
          >
            <Image
              src="/app-images/app-icon/app-icon.png"
              alt="MyLife app icon"
              width={50}
              height={50}
              priority
              className="size-11 rounded-[13px] object-cover shadow-[0_2px_7px_rgba(35,25,60,0.12)] transition-transform duration-200 group-hover:scale-[1.04] sm:size-12 sm:rounded-[14px]"
            />

            <span className="text-[23px] font-bold tracking-[-1px] text-[#211c2c] sm:text-[25px]">
              MyLife<span className="text-[#7654e8]">.</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {mainNavigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-11 items-center rounded-lg px-[17px] text-[14px] font-medium transition-all duration-200",
                    active
                      ? "bg-[#f5f1ff] text-[#704ce0]"
                      : "text-[#504a5b] hover:bg-[#faf9fc] hover:text-[#704ce0]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href="/download"
              className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-xl bg-[#7654e8] px-6 text-[14px] font-semibold text-white shadow-[0_3px_10px_rgba(118,84,232,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6845d8] hover:shadow-[0_7px_17px_rgba(118,84,232,0.22)]"
            >
              Get MyLife
              <ArrowUpRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Mobile / tablet menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#e8e4ed] bg-white text-[#302a3b] transition-colors hover:border-[#d8cdf5] hover:bg-[#f7f4ff] hover:text-[#7654e8] lg:hidden sm:size-12"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X size={22} strokeWidth={1.8} />
            ) : (
              <Menu size={22} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[76px] z-50 bg-[#211c2c]/25 backdrop-blur-[2px] sm:top-[82px] lg:hidden">
          {/* Backdrop click closes menu */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 size-full cursor-default"
          />

          {/* Menu panel */}
          <div
            id="mobile-navigation"
            className="relative max-h-[calc(100dvh-76px)] overflow-y-auto border-b border-[#eae7ef] bg-white shadow-[0_18px_35px_rgba(30,20,50,0.12)] sm:max-h-[calc(100dvh-82px)]"
          >
            <div className="container px-5 pb-6 pt-5 sm:px-6">
              {/* Menu heading */}
              <div className="mb-4 flex items-center justify-between border-b border-[#eeeaf2] pb-4">
                <div>
                  <p className="text-sm font-semibold text-[#282231]">
                    Explore MyLife
                  </p>
                  <p className="mt-1 text-xs text-[#918a9c]">
                    Navigate through the website
                  </p>
                </div>

                <span className="rounded-lg bg-[#f5f1ff] px-3 py-1.5 text-[11px] font-semibold text-[#7654e8]">
                  MENU
                </span>
              </div>

              {/* Navigation links */}
              <nav aria-label="Mobile navigation" className="space-y-1.5">
                {mainNavigation.map((item, index) => {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobileMenu}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-[54px] items-center justify-between rounded-xl border px-4 transition-colors duration-200",
                        active
                          ? "border-[#e9e1fc] bg-[#f7f4ff] text-[#704ce0]"
                          : "border-transparent bg-white text-[#403a4b] hover:border-[#eeeaf2] hover:bg-[#faf9fc]",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex size-7 items-center justify-center rounded-lg text-[11px] font-semibold",
                            active
                              ? "bg-white text-[#7654e8]"
                              : "bg-[#f5f3f8] text-[#928b9c]",
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-[14px] font-semibold">
                          {item.label}
                        </span>
                      </span>

                      {active && (
                        <span className="size-2 rounded-full bg-[#7654e8]" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* CTA */}
              <div className="mt-5 border-t border-[#eeeaf2] pt-5">
                <Link
                  href="/download"
                  onClick={closeMobileMenu}
                  className="group flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#7654e8] px-5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(118,84,232,0.16)] transition-colors hover:bg-[#6845d8]"
                >
                  Get MyLife
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <p className="mt-3 text-center text-xs text-[#9690a0]">
                  Your personal space for everyday organization.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
