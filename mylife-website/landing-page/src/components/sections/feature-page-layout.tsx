import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Layers3,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

import { featurePages, type FeaturePageData } from "@/data/feature-pages";
import { cn } from "@/lib/utils";

interface FeaturePageLayoutProps {
  feature: FeaturePageData;
}

export function FeaturePageLayout({ feature }: FeaturePageLayoutProps) {
  const relatedFeatures = feature.relatedFeatures
    .map((slug) => featurePages.find((item) => item.slug === slug))
    .filter((item): item is FeaturePageData => Boolean(item));

  return (
    <main className="overflow-x-clip bg-background">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-border/60 bg-[#faf9ff]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-purple-200/30 blur-[110px]" />
          <div className="absolute -bottom-48 left-0 size-[440px] rounded-full bg-violet-200/20 blur-[110px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#8b5cf6_0.7px,transparent_0.7px)] [background-size:24px_24px] opacity-[0.12]" />
        </div>

        <div className="container mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-10 lg:pb-28">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-center justify-between gap-4 sm:mb-16">
              <Link
                href="/features"
                className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-2 text-sm font-semibold text-foreground-secondary shadow-sm transition-all hover:border-brand/30 hover:bg-white hover:text-brand"
              >
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                All features
              </Link>

              <Badge className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-4 py-2 text-brand shadow-sm">
                <Sparkles className="size-3.5" />
                {feature.eyebrow}
              </Badge>
            </div>
          </Reveal>

          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
            {/* HERO CONTENT */}
            <Reveal>
              <div className="mx-auto w-full max-w-2xl lg:mx-0">
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand sm:text-sm">
                  MYLIFE / PERSONAL PRODUCTIVITY
                </p>

                <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-[-0.045em] text-foreground sm:text-5xl md:text-6xl xl:text-[4.5rem]">
                  {feature.title}
                  <span className="mt-2 block bg-gradient-to-r from-brand via-purple-500 to-violet-400 bg-clip-text pb-2 text-transparent">
                    with MyLife.
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-base leading-8 text-foreground-secondary sm:text-lg">
                  {feature.description}
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href="/download"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "min-h-12 justify-center rounded-full px-7 shadow-lg shadow-brand/20",
                    )}
                  >
                    Get MyLife
                    <ArrowUpRight className="size-4" />
                  </Link>

                  <Link
                    href="/features"
                    className={cn(
                      buttonVariants({
                        variant: "outline",
                        size: "lg",
                      }),
                      "min-h-12 justify-center rounded-full border-border bg-white px-7",
                    )}
                  >
                    Explore features
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="mt-9 grid gap-3 border-t border-border/70 pt-6 sm:grid-cols-2 sm:gap-5">
                  <div className="flex items-center gap-3 text-sm text-foreground-secondary">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Check className="size-4" />
                    </span>
                    One personal assistant
                  </div>

                  <div className="flex items-center gap-3 text-sm text-foreground-secondary">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Check className="size-4" />
                    </span>
                    Connected daily planning
                  </div>
                </div>
              </div>
            </Reveal>

            {/* APP SCREENSHOT */}
            <Reveal delay={0.12}>
              <div className="relative mx-auto w-full max-w-[390px] lg:max-w-[420px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 inset-y-12 rounded-full bg-brand/20 blur-[70px]"
                />

                <div className="relative rounded-[2.5rem] border border-white bg-white p-2.5 shadow-[0_30px_90px_rgba(65,45,120,0.16)] sm:p-3">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-[#f3efff]">
                    <Image
                      src={feature.screenshots[0]}
                      alt={`${feature.title} screen from the MyLife Android app`}
                      fill
                      priority
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 420px"
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl border border-border/70 bg-white p-4 shadow-xl sm:flex md:-left-10">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Check className="size-5" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-foreground">
                      Made for everyday life
                    </p>
                    <p className="mt-0.5 text-xs text-foreground-muted">
                      Your life, more organized
                    </p>
                  </div>
                </div>

                <div className="absolute -right-3 top-12 hidden rounded-2xl border border-border/70 bg-white/95 px-4 py-3 shadow-lg sm:block md:-right-8">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Sparkles className="size-4 text-brand" />
                    Your personal assistant
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <div>
                <Badge variant="secondary">FEATURE OVERVIEW</Badge>

                <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                  A better way to manage{" "}
                  <span className="gradient-text">
                    {feature.title.toLowerCase()}.
                  </span>
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="border-l-2 border-brand/30 pl-5 sm:pl-8">
                <p className="text-base leading-8 text-foreground-secondary sm:text-lg">
                  {feature.overview}
                </p>

                <p className="mt-5 text-sm leading-7 text-foreground-muted">
                  {feature.shortDescription}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section-padding bg-[#f8f7fc]">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="WHY MYLIFE"
              title={
                <>
                  Designed around your{" "}
                  <span className="gradient-text">everyday life.</span>
                </>
              }
              description="Keep important parts of your daily routine organized with one connected personal assistant."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {feature.benefits.map((benefit, index) => (
              <Reveal key={benefit} delay={index * 0.06}>
                <Card className="group h-full rounded-2xl border-border/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5">
                  <CardContent className="p-6 sm:p-7">
                    <div className="mb-6 flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Check className="size-5" />
                    </div>

                    <p className="font-semibold leading-7 text-foreground">
                      {benefit}
                    </p>

                    <div className="mt-6 h-1 w-10 rounded-full bg-brand/20 transition-all duration-300 group-hover:w-16 group-hover:bg-brand" />
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal>
              <div className="max-w-xl">
                <Badge variant="secondary">
                  <Layers3 className="mr-1 size-3.5" />
                  WHAT YOU CAN DO
                </Badge>

                <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                  Everything you need to stay{" "}
                  <span className="gradient-text">on top of things.</span>
                </h2>

                <p className="mt-5 text-base leading-8 text-foreground-secondary">
                  Explore the tools and experiences available in the MyLife{" "}
                  {feature.title.toLowerCase()} module.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-3">
              {feature.capabilities.map((capability, index) => (
                <Reveal key={capability} delay={index * 0.06}>
                  <div className="flex items-start gap-4 rounded-2xl border border-border/70 bg-white p-4 shadow-sm transition-all hover:border-brand/30 hover:shadow-md sm:p-5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Check className="size-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-6 text-foreground">
                        {capability}
                      </p>
                    </div>

                    <span className="pt-1 text-xs font-semibold tabular-nums text-foreground-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APP SCREENSHOTS */}
      <section className="section-padding bg-[#f8f7fc]">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="INSIDE THE APP"
              title={
                <>
                  See it <span className="gradient-text">in action.</span>
                </>
              }
              description={`Explore real ${feature.title.toLowerCase()} screens from the MyLife Android application.`}
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-16 lg:grid-cols-4 xl:grid-cols-5">
            {feature.screenshots.map((screenshot, index) => (
              <Reveal key={screenshot} delay={(index % 5) * 0.05}>
                <div className="group min-w-0">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-border/80 bg-white p-1.5 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl sm:rounded-3xl sm:p-2.5">
                    <div className="relative size-full overflow-hidden rounded-xl bg-[#f3efff] sm:rounded-2xl">
                      <Image
                        src={screenshot}
                        alt={`${feature.title} app screenshot ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-center text-xs font-semibold text-foreground-muted sm:text-sm">
                    Screen {index + 1}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED FEATURES */}
      {relatedFeatures.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <SectionHeading
                eyebrow="EXPLORE MYLIFE"
                title={
                  <>
                    Everything works better{" "}
                    <span className="gradient-text">together.</span>
                  </>
                }
                description="Discover other parts of MyLife that help you organize your everyday activities."
              />
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
              {relatedFeatures.map((related, index) => (
                <Reveal key={related.slug} delay={index * 0.06}>
                  <Link
                    href={`/features/${related.slug}`}
                    className="group block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
                  >
                    <Card className="h-full rounded-2xl border-border/70 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand/30 group-hover:shadow-xl group-hover:shadow-brand/5">
                      <CardContent className="flex h-full items-center justify-between gap-4 p-5 sm:p-6">
                        <div className="min-w-0">
                          <h3 className="font-bold text-foreground transition-colors group-hover:text-brand">
                            {related.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-foreground-secondary">
                            {related.shortDescription}
                          </p>
                        </div>

                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-all group-hover:bg-brand group-hover:text-white">
                          <ChevronRight className="size-5" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}

      <section className="relative overflow-hidden bg-[#f8f7fc] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="group relative isolate overflow-hidden rounded-[2rem] bg-[#21163f] shadow-[0_30px_100px_rgba(48,28,94,0.20)] sm:rounded-[2.5rem]">
              {/* Background details */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
              >
                <div className="absolute -right-40 -top-48 size-[520px] rounded-full bg-[#8057ed]/30 blur-[100px]" />
                <div className="absolute -bottom-52 -left-32 size-[420px] rounded-full bg-[#6041c9]/30 blur-[100px]" />
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_0.7px,transparent_0.7px)] [background-size:22px_22px] opacity-30" />
              </div>

              <div className="grid items-center gap-12 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-16 lg:py-20 xl:px-20">
                {/* Left: CTA content */}
                <div className="relative z-10 max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-semibold tracking-wide text-purple-100 backdrop-blur-md sm:text-sm">
                    <Sparkles className="size-4 text-purple-300" />
                    MAKE ROOM FOR WHAT MATTERS
                  </div>

                  <h2 className="mt-7 text-3xl font-bold leading-[1.15] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-[3.5rem]">
                    Your life has many parts.
                    <span className="mt-2 block bg-gradient-to-r from-[#c7b5ff] via-[#a98aff] to-[#e1d5ff] bg-clip-text text-transparent">
                      Bring them together.
                    </span>
                  </h2>

                  <p className="mt-6 max-w-xl text-base leading-8 text-purple-100/75 sm:text-lg">
                    From daily tasks and reminders to finances, goals, habits
                    and personal notes — keep your everyday life organized with
                    MyLife.
                  </p>

                  <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link
                      href="/download"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "min-h-13 justify-center rounded-full border border-white bg-white px-7 font-semibold text-[#38236f] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-purple-50",
                      )}
                    >
                      Get MyLife
                      <ArrowUpRight className="size-4" />
                    </Link>

                    <Link
                      href="/features"
                      className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10"
                    >
                      Explore all features
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-purple-100/70">
                    <span className="inline-flex items-center gap-2">
                      <Check className="size-4 text-purple-300" />
                      One personal assistant
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Check className="size-4 text-purple-300" />
                      Your everyday essentials
                    </span>
                  </div>
                </div>

                {/* Right: Product-inspired visual */}
                <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
                  <div
                    aria-hidden="true"
                    className="absolute inset-8 rounded-full bg-[#9878ff]/25 blur-[70px]"
                  />

                  <div className="relative rounded-[1.75rem] border border-white/15 bg-white/[0.09] p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-5">
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <p className="text-xs font-medium text-purple-200/70">
                          MYLIFE PERSONAL ASSISTANT
                        </p>
                        <p className="mt-1 text-lg font-bold text-white">
                          Everything in one place
                        </p>
                      </div>

                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-purple-200">
                        <Sparkles className="size-5" />
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 transition-colors hover:bg-white/[0.13]">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-violet-300/15 text-violet-200">
                          <Check className="size-4" />
                        </div>
                        <p className="mt-4 text-sm font-semibold text-white">
                          Tasks
                        </p>
                        <p className="mt-1 text-xs text-purple-100/60">
                          Daily planning
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 transition-colors hover:bg-white/[0.13]">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-purple-300/15 text-purple-200">
                          <Sparkles className="size-4" />
                        </div>
                        <p className="mt-4 text-sm font-semibold text-white">
                          Reminders
                        </p>
                        <p className="mt-1 text-xs text-purple-100/60">
                          Important moments
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 transition-colors hover:bg-white/[0.13]">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-fuchsia-300/15 text-fuchsia-200">
                          <Check className="size-4" />
                        </div>
                        <p className="mt-4 text-sm font-semibold text-white">
                          Goals & Habits
                        </p>
                        <p className="mt-1 text-xs text-purple-100/60">
                          Personal progress
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 transition-colors hover:bg-white/[0.13]">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-blue-300/15 text-blue-200">
                          <ArrowRight className="size-4" />
                        </div>
                        <p className="mt-4 text-sm font-semibold text-white">
                          Finance
                        </p>
                        <p className="mt-1 text-xs text-purple-100/60">
                          Financial overview
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-200">
                        <Check className="size-5" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white">
                          One connected experience
                        </p>
                        <p className="mt-1 text-xs leading-5 text-purple-100/60">
                          Your everyday essentials, organized together.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute -right-3 -top-4 -z-10 size-24 rounded-full border border-white/10 sm:-right-6 sm:-top-6 sm:size-32" />
                  <div className="pointer-events-none absolute -bottom-5 -left-4 -z-10 size-20 rounded-full border border-white/10 sm:-bottom-7 sm:-left-6 sm:size-28" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
