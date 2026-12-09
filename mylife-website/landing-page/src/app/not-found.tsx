"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Home,
  Compass,
  LifeBuoy,
  Search,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#FAF9FF] text-[#211D2C]">
      {/* Background details */}
      <div className="pointer-events-none absolute -right-40 -top-40 size-[480px] rounded-full bg-[#EDE6FF]/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 size-[450px] rounded-full bg-[#EEE9FF]/70 blur-3xl" />

      {/* Minimal brand header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#7046E8] text-white shadow-[0_4px_12px_rgba(112,70,232,0.2)] transition group-hover:-translate-y-0.5">
            <span className="text-xl font-extrabold tracking-tight">M</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#211D2C]">
            MyLife<span className="text-[#7046E8]">.</span>
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#E8E2F0] bg-white/80 px-4 py-2.5 text-xs font-semibold text-[#514B5F] transition hover:border-[#CDBEF4] hover:text-[#7046E8] sm:text-sm"
        >
          <Home size={15} />
          <span>Home</span>
        </Link>
      </header>

      {/* Main 404 content */}
      <section className="relative z-10 flex flex-1 items-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          {/* Left: Error message */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E7DFFC] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.13em] text-[#7046E8] shadow-sm">
              <span className="size-2 rounded-full bg-[#7046E8]" />
              Error 404 · Page not found
            </div>

            <h1 className="mt-6 text-[38px] font-bold leading-[1.12] tracking-[-0.045em] text-[#211D2C] sm:text-5xl lg:text-[58px]">
              Oops! This page
              <br className="hidden sm:block" />
              <span className="text-[#7046E8]"> went missing.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#777184] sm:text-base lg:mx-0">
              We couldn't find the page you're looking for. It may have been
              moved, renamed, or the link may be incorrect. Let's get you back
              on track.
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-[#7046E8] px-6 py-3.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(112,70,232,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#5D36CF] hover:shadow-[0_9px_24px_rgba(112,70,232,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7046E8] focus-visible:ring-offset-2"
              >
                <Home size={18} />
                Back to homepage
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <button
                type="button"
                onClick={() => window.history.back()}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#E6E0ED] bg-white px-6 py-3.5 text-sm font-semibold text-[#302B3C] transition hover:border-[#CDBEF4] hover:bg-[#F8F5FF] hover:text-[#7046E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7046E8] focus-visible:ring-offset-2"
              >
                <ArrowLeft size={17} />
                Go back
              </button>
            </div>

            {/* Small reassurance */}
            <p className="mt-6 text-xs text-[#9891A4]">
              Don't worry, there's plenty more to discover in MyLife.
            </p>
          </div>

          {/* Right: Custom 404 visual */}
          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[410px] lg:max-w-[470px]">
              {/* Decorative circles */}
              <div className="absolute inset-[8%] rounded-full border border-dashed border-[#D9CCFA]" />
              <div className="absolute inset-[17%] rounded-full border border-[#E8E0F8]" />
              <div className="absolute inset-[27%] rounded-full bg-[#F0EBFF]" />

              {/* Floating accent dots */}
              <div className="absolute left-[17%] top-[25%] size-3 rounded-full bg-[#A68AF5]" />
              <div className="absolute right-[16%] top-[34%] size-2.5 rounded-full bg-[#7046E8]" />
              <div className="absolute bottom-[22%] left-[26%] size-2 rounded-full bg-[#C1AEF7]" />

              {/* Main 404 */}
              <div className="relative z-10 text-center">
                <div className="text-[105px] font-black leading-none tracking-[-0.105em] text-[#7046E8] drop-shadow-[0_10px_20px_rgba(112,70,232,0.13)] sm:text-[135px] lg:text-[155px]">
                  404
                </div>
                <div className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full border border-[#E1D7FA] bg-white px-4 py-2 shadow-sm">
                  <Search size={14} className="text-[#7046E8]" />
                  <span className="text-xs font-semibold text-[#777184]">
                    Page unavailable
                  </span>
                </div>
              </div>

              {/* Floating message */}
              <div className="absolute right-0 top-[13%] rounded-xl border border-[#E9E3F1] bg-white px-3.5 py-3 shadow-[0_8px_25px_rgba(48,31,85,0.08)] sm:right-2">
                <div className="flex items-center gap-2">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-[#F0EBFF] text-[#7046E8]">
                    <Compass size={17} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#302B3C]">
                      Lost your way?
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#898397]">
                      Find your way home
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom floating badge */}
              <div className="absolute bottom-[12%] left-0 rounded-xl border border-[#E9E3F1] bg-white px-3.5 py-3 shadow-[0_8px_25px_rgba(48,31,85,0.08)] sm:left-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-[#EAF8F1] text-[#159B69]">
                    <LifeBuoy size={17} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#302B3C]">
                      We're here to help
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#898397]">
                      MyLife support
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Helpful destinations */}
      <section className="relative z-10 border-t border-[#EAE5F1] bg-white/75">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:px-8 sm:py-6 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <p className="text-sm font-bold text-[#302B3C]">
              Maybe you were looking for...
            </p>
            <p className="mt-1 text-xs text-[#898397]">
              Explore some useful places on our website.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Link
              href="/features"
              className="group inline-flex items-center justify-between gap-3 rounded-lg border border-[#ECE7F3] bg-white px-4 py-3 text-xs font-semibold text-[#514B5F] transition hover:border-[#CDBEF4] hover:bg-[#F8F5FF] hover:text-[#7046E8]"
            >
              Explore features
              <ArrowUpRight
                size={15}
                className="text-[#A69CB9] group-hover:text-[#7046E8]"
              />
            </Link>

            <Link
              href="/download"
              className="group inline-flex items-center justify-between gap-3 rounded-lg border border-[#ECE7F3] bg-white px-4 py-3 text-xs font-semibold text-[#514B5F] transition hover:border-[#CDBEF4] hover:bg-[#F8F5FF] hover:text-[#7046E8]"
            >
              Get MyLife
              <ArrowUpRight
                size={15}
                className="text-[#A69CB9] group-hover:text-[#7046E8]"
              />
            </Link>

            <Link
              href="/help"
              className="group inline-flex items-center justify-between gap-3 rounded-lg border border-[#ECE7F3] bg-white px-4 py-3 text-xs font-semibold text-[#514B5F] transition hover:border-[#CDBEF4] hover:bg-[#F8F5FF] hover:text-[#7046E8]"
            >
              Help & support
              <ArrowUpRight
                size={15}
                className="text-[#A69CB9] group-hover:text-[#7046E8]"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-[#FAF9FF] px-5 py-4 text-center sm:px-8">
        <p className="text-[11px] text-[#9891A4]">
          Made with care <span className="text-[#7046E8]">♥</span> MyLife. Your
          life, beautifully organized.
        </p>
      </footer>
    </main>
  );
}
