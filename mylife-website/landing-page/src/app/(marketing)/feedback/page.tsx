"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Lightbulb,
  MessageSquare,
  Send,
  X,
} from "lucide-react";

const feedbackTypes = [
  "General feedback",
  "Feature suggestion",
  "Improvement idea",
  "User experience",
  "Other",
];

const ratings = [
  { value: "1", label: "Poor" },
  { value: "2", label: "Fair" },
  { value: "3", label: "Good" },
  { value: "4", label: "Very good" },
  { value: "5", label: "Excellent" },
];

export default function FeedbackPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "General feedback",
    subject: "",
    message: "",
    rating: "",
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
      "Your feedback form is ready, but submission has not been connected yet. Feedback delivery and storage will be enabled during the backend integration stage.",
    );
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-16 text-center sm:py-20 lg:py-24">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-[#e8e0fa] bg-white text-[#7654e8] shadow-sm">
            <MessageSquare size={22} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#7654e8]">
            Your voice matters
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-[-1.8px] text-[#211c2c] sm:text-5xl lg:text-[58px] lg:leading-[1.12]">
            Help us make
            <span className="text-[#7654e8]"> MyLife better.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#777180] sm:text-base">
            Have an idea, suggestion or something you'd like to see improved?
            Share your thoughts and help shape the MyLife experience.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="container py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Information panel */}
          <aside>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7654e8]">
              Share your thoughts
            </p>

            <h2 className="mt-3 max-w-md text-2xl font-bold tracking-tight text-[#292333] sm:text-3xl">
              Every suggestion can make a difference.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#777180]">
              Feedback helps identify what works well, what could be better and
              which improvements may be valuable for MyLife users.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#ece7f3] bg-[#faf9fc] text-[#7654e8]">
                  <Lightbulb size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    Suggest a feature
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Tell us about a feature or capability you would find useful.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#ece7f3] bg-[#faf9fc] text-[#7654e8]">
                  <MessageSquare size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    Share your experience
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Let us know what you like and what could be improved.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#ece7f3] bg-[#faf9fc] text-[#7654e8]">
                  <CheckCircle2 size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    Help improve the product
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Share practical ideas that could improve everyday use.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-[#ece7f3] bg-[#faf9fc] p-5">
              <h3 className="text-sm font-semibold text-[#302a3b]">
                Need assistance instead?
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#827b8b]">
                If you are experiencing a technical problem or need help with
                your account, use the appropriate support resource.
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
                >
                  Contact us
                  <ArrowUpRight size={13} />
                </Link>

                <Link
                  href="/report-issue"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
                >
                  Report an issue
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </aside>

          {/* Feedback form */}
          <div className="rounded-2xl border border-[#eae6f0] bg-white p-5 shadow-[0_8px_30px_rgba(35,25,60,0.035)] sm:p-8 lg:p-9">
            <div className="border-b border-[#eeeaf4] pb-6">
              <h2 className="text-xl font-bold tracking-tight text-[#292333]">
                Submit your feedback
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#827b8b]">
                Tell us what you think about MyLife.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              {/* Name and email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="feedback-name"
                    className="mb-2 block text-xs font-semibold text-[#40394b]"
                  >
                    Your name <span className="text-[#7654e8]">*</span>
                  </label>

                  <input
                    id="feedback-name"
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
                    htmlFor="feedback-email"
                    className="mb-2 block text-xs font-semibold text-[#40394b]"
                  >
                    Email address <span className="text-[#7654e8]">*</span>
                  </label>

                  <input
                    id="feedback-email"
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

              {/* Feedback type */}
              <div>
                <label
                  htmlFor="feedback-type"
                  className="mb-2 block text-xs font-semibold text-[#40394b]"
                >
                  Feedback type
                </label>

                <div className="relative">
                  <select
                    id="feedback-type"
                    name="type"
                    value={form.type}
                    onChange={(event) =>
                      updateField("type", event.target.value)
                    }
                    className="h-12 w-full appearance-none rounded-xl border border-[#e8e3ed] bg-white px-4 pr-11 text-sm text-[#302a3b] outline-none transition-all focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10"
                  >
                    {feedbackTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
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
                  htmlFor="feedback-subject"
                  className="mb-2 block text-xs font-semibold text-[#40394b]"
                >
                  Subject <span className="text-[#7654e8]">*</span>
                </label>

                <input
                  id="feedback-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={150}
                  value={form.subject}
                  onChange={(event) =>
                    updateField("subject", event.target.value)
                  }
                  placeholder="What would you like to share?"
                  className="h-12 w-full rounded-xl border border-[#e8e3ed] bg-white px-4 text-sm text-[#302a3b] outline-none transition-all placeholder:text-[#aaa4b1] focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10"
                />
              </div>

              {/* Optional rating */}
              <fieldset>
                <legend className="mb-3 text-xs font-semibold text-[#40394b]">
                  How would you rate your MyLife experience?
                  <span className="ml-1 font-normal text-[#9a93a2]">
                    (Optional)
                  </span>
                </legend>

                <div className="grid grid-cols-5 gap-2">
                  {ratings.map((rating) => {
                    const selected = form.rating === rating.value;

                    return (
                      <button
                        key={rating.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          updateField("rating", selected ? "" : rating.value)
                        }
                        className={`flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-xl border text-center transition-colors ${
                          selected
                            ? "border-[#cbbcf0] bg-[#f5f1ff] text-[#6846d5]"
                            : "border-[#eae6f0] bg-white text-[#777180] hover:border-[#d8ccf3] hover:bg-[#faf9fc]"
                        }`}
                      >
                        <span className="text-sm font-bold">
                          {rating.value}/5
                        </span>
                        <span className="text-[9px] font-medium sm:text-[10px]">
                          {rating.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Message */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="feedback-message"
                    className="text-xs font-semibold text-[#40394b]"
                  >
                    Your feedback <span className="text-[#7654e8]">*</span>
                  </label>

                  <span className="text-[11px] text-[#9a93a2]">
                    {form.message.length}/3000
                  </span>
                </div>

                <textarea
                  id="feedback-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={6}
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  placeholder="Share your thoughts, ideas or suggestions..."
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
                  className="group flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#7654e8] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#6845d8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7654e8]/20"
                >
                  Prepare feedback
                  <Send
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>

                <p className="mt-3 text-center text-[11px] leading-5 text-[#9891a0]">
                  Feedback submission and storage will be enabled during backend
                  integration.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom section */}
      <section className="border-t border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-12 text-center sm:py-14">
          <h2 className="text-xl font-bold tracking-tight text-[#292333] sm:text-2xl">
            Have another question?
          </h2>

          <p className="mt-2 text-sm text-[#827b8b]">
            Explore our help resources or contact the MyLife team.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/faq"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#e4dff0] bg-white px-5 text-sm font-semibold text-[#40394b] transition-colors hover:bg-[#f8f6fb]"
            >
              Browse FAQ
              <ArrowUpRight size={15} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#7654e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#6845d8]"
            >
              Contact us
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
