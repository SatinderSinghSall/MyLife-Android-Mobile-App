"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  FileText,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
} from "lucide-react";

const contactTopics = [
  "General enquiry",
  "Account assistance",
  "Feature question",
  "Technical problem",
  "Feedback or suggestion",
  "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "General enquiry",
    subject: "",
    message: "",
  });

  const [notice, setNotice] = useState("");

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
    setNotice("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setNotice(
      "The contact form is ready, but message delivery has not been connected yet. Please check back when contact submissions are enabled.",
    );
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-[#e8e0fa] bg-white text-[#7654e8] shadow-sm">
              <MessageSquare size={22} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#7654e8]">
              Contact MyLife
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-[-1.8px] text-[#211c2c] sm:text-5xl lg:text-[58px] lg:leading-[1.12]">
              Let's get in
              <span className="text-[#7654e8]"> touch.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#777180] sm:text-base">
              Have a question, need assistance or want to share an idea? Use the
              contact form below to prepare your message for the MyLife team.
            </p>
          </div>
        </div>
      </section>

      {/* Contact content */}
      <section className="container py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left information panel */}
          <aside>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7654e8]">
              Get assistance
            </p>

            <h2 className="mt-3 max-w-md text-2xl font-bold tracking-tight text-[#292333] sm:text-3xl">
              How can we help you today?
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#777180]">
              Choose the topic that best describes your enquiry. This helps
              organize your message and makes it easier to direct it to the
              appropriate support area.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#ece7f3] bg-[#faf9fc] text-[#7654e8]">
                  <CircleHelp size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    General questions
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Learn about MyLife and its available features.
                  </p>
                  <Link
                    href="/faq"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
                  >
                    Browse FAQs
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#ece7f3] bg-[#faf9fc] text-[#7654e8]">
                  <FileText size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    Help and guidance
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Find information about using the application.
                  </p>
                  <Link
                    href="/help"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
                  >
                    Visit help centre
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#ece7f3] bg-[#faf9fc] text-[#7654e8]">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    Report a problem
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Found something that isn't working as expected?
                  </p>
                  <Link
                    href="/report-issue"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
                  >
                    Report an issue
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-[#ece7f3] bg-[#faf9fc] p-5">
              <div className="flex items-center gap-2 text-[#7654e8]">
                <Mail size={17} />
                <span className="text-sm font-semibold text-[#302a3b]">
                  Before contacting us
                </span>
              </div>

              <p className="mt-3 text-xs leading-6 text-[#827b8b]">
                You may find an immediate answer in the FAQ or Help Centre.
                These resources are a useful starting point for common
                questions.
              </p>

              <Link
                href="/support"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
              >
                Explore support resources
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          {/* Contact form */}
          <div className="rounded-2xl border border-[#eae6f0] bg-white p-5 shadow-[0_8px_30px_rgba(35,25,60,0.035)] sm:p-8 lg:p-9">
            <div className="border-b border-[#eeeaf4] pb-6">
              <h2 className="text-xl font-bold tracking-tight text-[#292333]">
                Send us a message
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#827b8b]">
                Fill in the details below to prepare your enquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              {/* Name and email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold text-[#40394b]"
                  >
                    Your name <span className="text-[#7654e8]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    placeholder="Enter your name"
                    className="h-12 w-full rounded-xl border border-[#e8e3ed] bg-white px-4 text-sm text-[#302a3b] outline-none transition-all placeholder:text-[#aaa4b1] focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold text-[#40394b]"
                  >
                    Email address <span className="text-[#7654e8]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-xl border border-[#e8e3ed] bg-white px-4 text-sm text-[#302a3b] outline-none transition-all placeholder:text-[#aaa4b1] focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10"
                  />
                </div>
              </div>

              {/* Topic */}
              <div>
                <label
                  htmlFor="contact-topic"
                  className="mb-2 block text-xs font-semibold text-[#40394b]"
                >
                  What is your enquiry about?
                </label>

                <div className="relative">
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={(event) =>
                      updateField("topic", event.target.value)
                    }
                    className="h-12 w-full appearance-none rounded-xl border border-[#e8e3ed] bg-white px-4 pr-11 text-sm text-[#302a3b] outline-none transition-all focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10"
                  >
                    {contactTopics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8d8698]"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold text-[#40394b]"
                >
                  Subject <span className="text-[#7654e8]">*</span>
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={150}
                  value={form.subject}
                  onChange={(event) =>
                    updateField("subject", event.target.value)
                  }
                  placeholder="Briefly describe your enquiry"
                  className="h-12 w-full rounded-xl border border-[#e8e3ed] bg-white px-4 text-sm text-[#302a3b] outline-none transition-all placeholder:text-[#aaa4b1] focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10"
                />
              </div>

              {/* Message */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-[#40394b]"
                  >
                    Your message <span className="text-[#7654e8]">*</span>
                  </label>

                  <span className="text-[11px] text-[#9a93a2]">
                    {form.message.length}/3000
                  </span>
                </div>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={6}
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  placeholder="Tell us how we can help..."
                  className="w-full resize-y rounded-xl border border-[#e8e3ed] bg-white px-4 py-3.5 text-sm leading-6 text-[#302a3b] outline-none transition-all placeholder:text-[#aaa4b1] focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10"
                />
              </div>

              {/* Status */}
              {notice && (
                <div
                  role="status"
                  className="rounded-xl border border-[#eadfc1] bg-[#fffaf0] p-4 text-xs leading-6 text-[#775d27]"
                >
                  {notice}
                </div>
              )}

              {/* Submit */}
              <div className="border-t border-[#eeeaf4] pt-5">
                <button
                  type="submit"
                  className="group flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#7654e8] px-6 text-sm font-semibold text-white transition-all hover:bg-[#6845d8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7654e8]/20"
                >
                  Prepare message
                  <Send
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>

                <p className="mt-3 text-center text-[11px] leading-5 text-[#9891a0]">
                  Form delivery will be enabled when the website backend
                  integration is completed.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-12 text-center sm:py-14">
          <h2 className="text-xl font-bold tracking-tight text-[#292333] sm:text-2xl">
            Looking for an answer?
          </h2>

          <p className="mt-2 text-sm text-[#827b8b]">
            You may find what you need in our frequently asked questions.
          </p>

          <Link
            href="/faq"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#e4dff0] bg-white px-5 py-3 text-sm font-semibold text-[#7654e8] transition-colors hover:border-[#d2c5ef] hover:bg-[#f8f5ff]"
          >
            Visit FAQ
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
