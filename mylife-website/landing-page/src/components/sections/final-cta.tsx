import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Check,
} from "lucide-react";

import { Reveal } from "@/components/ui/reveal";

export function FinalCTA() {
  return (
    <section className="border-t border-[#eae7ef] bg-[#faf9fc] px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-6xl">
            {/* Main CTA panel */}
            <div className="grid overflow-hidden rounded-[22px] border border-[#e9e5ef] bg-white shadow-[0_8px_35px_rgba(35,25,60,0.035)] lg:grid-cols-[1fr_330px]">
              {/* Main message */}
              <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e9e2f6] bg-[#f8f5ff] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7654e8]">
                  <span className="size-1.5 rounded-full bg-[#7654e8]" />
                  Your everyday workspace
                </div>

                <h2 className="mt-7 max-w-2xl text-3xl font-bold leading-[1.15] tracking-[-0.045em] text-[#211c2c] sm:text-4xl lg:text-[3.25rem]">
                  Make space for
                  <br className="hidden sm:block" />
                  what matters most.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#777182] sm:text-base sm:leading-8">
                  Bring your tasks, reminders, finances, goals, notes and
                  everyday plans together with MyLife. Discover a more organized
                  way to manage your personal life.
                </p>

                {/* Actions */}
                <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row">
                  <Link
                    href="/features"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#7654e8] px-6 py-3 text-sm font-semibold text-white shadow-[0_5px_15px_rgba(118,84,232,0.17)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6845d8] hover:shadow-[0_8px_20px_rgba(118,84,232,0.22)]"
                  >
                    Explore MyLife
                    <ArrowRight size={17} />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#e7e2ed] bg-white px-6 py-3 text-sm font-semibold text-[#393345] transition-colors hover:border-[#cfc1f2] hover:bg-[#faf8ff] hover:text-[#7654e8]"
                  >
                    <Mail size={16} />
                    Get in touch
                  </Link>
                </div>

                {/* Small supporting points */}
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                  {["One connected workspace", "Designed for everyday use"].map(
                    (item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#777182]"
                      >
                        <Check size={14} className="text-emerald-600" />
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* Right navigation panel */}
              <div className="border-t border-[#eeeaf2] bg-[#faf9fc] px-6 py-8 sm:px-10 lg:border-l lg:border-t-0 lg:px-8 lg:py-12">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9992a3]">
                  Discover MyLife
                </p>

                <div className="mt-6 space-y-1">
                  <Link
                    href="/features"
                    className="group flex items-center justify-between gap-3 rounded-xl px-3 py-3.5 transition-colors hover:bg-white"
                  >
                    <span className="text-sm font-semibold text-[#393345] transition-colors group-hover:text-[#7654e8]">
                      Explore features
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-[#aaa4b3] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7654e8]"
                    />
                  </Link>

                  <Link
                    href="/faq"
                    className="group flex items-center justify-between gap-3 rounded-xl px-3 py-3.5 transition-colors hover:bg-white"
                  >
                    <span className="text-sm font-semibold text-[#393345] transition-colors group-hover:text-[#7654e8]">
                      Frequently asked questions
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-[#aaa4b3] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7654e8]"
                    />
                  </Link>

                  <Link
                    href="/about"
                    className="group flex items-center justify-between gap-3 rounded-xl px-3 py-3.5 transition-colors hover:bg-white"
                  >
                    <span className="text-sm font-semibold text-[#393345] transition-colors group-hover:text-[#7654e8]">
                      About the project
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-[#aaa4b3] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7654e8]"
                    />
                  </Link>
                </div>

                {/* Support information */}
                <div className="mt-7 border-t border-[#e9e5ef] pt-6">
                  <p className="text-xs leading-6 text-[#777182]">
                    Need assistance or have a suggestion?
                  </p>

                  <Link
                    href="/support"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#7654e8] transition-colors hover:text-[#5f43c4]"
                  >
                    <MessageCircle size={16} />
                    Visit support
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom note */}
            <div className="mt-6 flex flex-col items-center justify-between gap-3 px-1 text-center sm:flex-row sm:text-left">
              <p className="text-xs leading-6 text-[#918a9c]">
                MyLife — your personal space for everyday organization.
              </p>

              <Link
                href="/roadmap"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#777182] transition-colors hover:text-[#7654e8]"
              >
                Follow the development journey
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
