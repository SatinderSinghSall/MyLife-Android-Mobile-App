"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bug,
  ChevronDown,
  CircleAlert,
  Info,
  Send,
  ShieldCheck,
} from "lucide-react";

const issueTypes = [
  "Application crash",
  "Feature not working",
  "Display or layout problem",
  "Account or login problem",
  "Data or synchronization problem",
  "Performance problem",
  "Other",
];

const severities = [
  {
    value: "low",
    label: "Low",
    description: "Minor inconvenience",
  },
  {
    value: "medium",
    label: "Medium",
    description: "Feature partially affected",
  },
  {
    value: "high",
    label: "High",
    description: "Important functionality affected",
  },
  {
    value: "critical",
    label: "Critical",
    description: "App unusable or serious data issue",
  },
];

const modules = [
  "Dashboard",
  "Tasks",
  "Reminders",
  "Calendar",
  "Finance",
  "Goals",
  "Habits",
  "Notes",
  "Journal",
  "Documents",
  "Authentication",
  "Profile and settings",
  "Other",
];

export default function ReportIssuePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    title: "",
    type: "Feature not working",
    severity: "medium",
    module: "Dashboard",
    description: "",
    steps: "",
    expected: "",
    actual: "",
    device: "",
    androidVersion: "",
    appVersion: "",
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
      "Your issue report is ready, but submission has not been connected yet. Bug report delivery and storage will be implemented during backend integration.",
    );
  };

  const inputClass =
    "h-12 w-full rounded-xl border border-[#e8e3ed] bg-white px-4 text-sm text-[#302a3b] outline-none transition-all placeholder:text-[#aaa4b1] focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10";

  const textareaClass =
    "w-full resize-y rounded-xl border border-[#e8e3ed] bg-white px-4 py-3.5 text-sm leading-6 text-[#302a3b] outline-none transition-all placeholder:text-[#aaa4b1] focus:border-[#a58bea] focus:ring-4 focus:ring-[#7654e8]/10";

  const labelClass = "mb-2 block text-xs font-semibold text-[#40394b]";

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-[#eeeaf4] bg-[#faf9fc]">
        <div className="container py-16 text-center sm:py-20 lg:py-24">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-[#e8e0fa] bg-white text-[#7654e8] shadow-sm">
            <Bug size={22} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#7654e8]">
            Technical support
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-[-1.8px] text-[#211c2c] sm:text-5xl lg:text-[58px] lg:leading-[1.12]">
            Report an
            <span className="text-[#7654e8]"> issue.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#777180] sm:text-base">
            Something isn't working as expected? Tell us what happened and
            provide the details needed to understand the problem.
          </p>
        </div>
      </section>

      {/* Form content */}
      <section className="container py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          {/* Information panel */}
          <aside>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7654e8]">
              Before submitting
            </p>

            <h2 className="mt-3 max-w-md text-2xl font-bold tracking-tight text-[#292333] sm:text-3xl">
              Help us understand the problem.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#777180]">
              A clear issue report makes it easier to identify the problem and
              investigate possible improvements.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f1ff] text-[#7654e8]">
                  <Info size={19} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    Describe what happened
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Include the screen or feature where you noticed the problem.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f1ff] text-[#7654e8]">
                  <CircleAlert size={19} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    Include reproduction steps
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Explain what you did before the issue occurred.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f1ff] text-[#7654e8]">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#302a3b]">
                    Avoid sensitive information
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#827b8b]">
                    Do not include passwords, OTPs, financial account
                    credentials or private document contents.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-[#ece7f3] bg-[#faf9fc] p-5">
              <h3 className="text-sm font-semibold text-[#302a3b]">
                Need general assistance?
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#827b8b]">
                You can also browse the Help Centre or contact the MyLife team
                for other questions.
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                <Link
                  href="/help"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
                >
                  Help centre
                  <ArrowUpRight size={13} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7654e8] hover:text-[#6240d0]"
                >
                  Contact us
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </aside>

          {/* Issue form */}
          <div className="rounded-2xl border border-[#eae6f0] bg-white p-5 shadow-[0_8px_30px_rgba(35,25,60,0.035)] sm:p-8 lg:p-9">
            <div className="border-b border-[#eeeaf4] pb-6">
              <h2 className="text-xl font-bold tracking-tight text-[#292333]">
                Issue details
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#827b8b]">
                Fields marked with an asterisk are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-7">
              {/* Contact information */}
              <fieldset className="space-y-5">
                <legend className="mb-4 text-sm font-bold text-[#302a3b]">
                  Your information
                </legend>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="issue-name" className={labelClass}>
                      Name <span className="text-[#7654e8]">*</span>
                    </label>
                    <input
                      id="issue-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="issue-email" className={labelClass}>
                      Email address <span className="text-[#7654e8]">*</span>
                    </label>
                    <input
                      id="issue-email"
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
                      className={inputClass}
                    />
                  </div>
                </div>
              </fieldset>

              <div className="border-t border-[#eeeaf4]" />

              {/* Issue classification */}
              <fieldset className="space-y-5">
                <legend className="mb-4 text-sm font-bold text-[#302a3b]">
                  Classify the issue
                </legend>

                <div>
                  <label htmlFor="issue-title" className={labelClass}>
                    Issue title <span className="text-[#7654e8]">*</span>
                  </label>
                  <input
                    id="issue-title"
                    name="title"
                    type="text"
                    required
                    minLength={5}
                    maxLength={150}
                    value={form.title}
                    onChange={(event) =>
                      updateField("title", event.target.value)
                    }
                    placeholder="Briefly describe the problem"
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="issue-type" className={labelClass}>
                      Issue type
                    </label>
                    <div className="relative">
                      <select
                        id="issue-type"
                        name="type"
                        value={form.type}
                        onChange={(event) =>
                          updateField("type", event.target.value)
                        }
                        className={`${inputClass} appearance-none pr-11`}
                      >
                        {issueTypes.map((type) => (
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

                  <div>
                    <label htmlFor="issue-module" className={labelClass}>
                      Affected module
                    </label>
                    <div className="relative">
                      <select
                        id="issue-module"
                        name="module"
                        value={form.module}
                        onChange={(event) =>
                          updateField("module", event.target.value)
                        }
                        className={`${inputClass} appearance-none pr-11`}
                      >
                        {modules.map((module) => (
                          <option key={module} value={module}>
                            {module}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={17}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8d8698]"
                      />
                    </div>
                  </div>
                </div>

                {/* Severity */}
                <div>
                  <p className={labelClass}>Severity</p>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {severities.map((severity) => {
                      const selected = form.severity === severity.value;

                      return (
                        <button
                          key={severity.value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            updateField("severity", severity.value)
                          }
                          className={`rounded-xl border p-3 text-left transition-colors ${
                            selected
                              ? "border-[#cbbcf0] bg-[#f7f4ff]"
                              : "border-[#eae6f0] bg-white hover:border-[#d8ccf3]"
                          }`}
                        >
                          <span className="flex items-center justify-between">
                            <span
                              className={`text-xs font-bold ${
                                selected ? "text-[#6846d5]" : "text-[#40394b]"
                              }`}
                            >
                              {severity.label}
                            </span>

                            <span
                              className={`size-3 rounded-full border ${
                                selected
                                  ? "border-[4px] border-[#7654e8] bg-white"
                                  : "border-[#d6d0dc] bg-white"
                              }`}
                            />
                          </span>

                          <span className="mt-1 block text-[11px] leading-5 text-[#827b8b]">
                            {severity.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </fieldset>

              <div className="border-t border-[#eeeaf4]" />

              {/* Description */}
              <fieldset className="space-y-5">
                <legend className="mb-4 text-sm font-bold text-[#302a3b]">
                  Describe the problem
                </legend>

                <div>
                  <label htmlFor="issue-description" className={labelClass}>
                    Issue description <span className="text-[#7654e8]">*</span>
                  </label>
                  <textarea
                    id="issue-description"
                    name="description"
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={4}
                    value={form.description}
                    onChange={(event) =>
                      updateField("description", event.target.value)
                    }
                    placeholder="Explain what happened and when you noticed it..."
                    className={textareaClass}
                  />
                </div>

                <div>
                  <label htmlFor="issue-steps" className={labelClass}>
                    Steps to reproduce
                  </label>
                  <textarea
                    id="issue-steps"
                    name="steps"
                    maxLength={3000}
                    rows={4}
                    value={form.steps}
                    onChange={(event) =>
                      updateField("steps", event.target.value)
                    }
                    placeholder={
                      "1. Open the application\n2. Navigate to the affected module\n3. Describe the action that causes the problem"
                    }
                    className={textareaClass}
                  />
                </div>

                <div>
                  <label htmlFor="issue-expected" className={labelClass}>
                    Expected behaviour
                  </label>
                  <textarea
                    id="issue-expected"
                    name="expected"
                    maxLength={1500}
                    rows={3}
                    value={form.expected}
                    onChange={(event) =>
                      updateField("expected", event.target.value)
                    }
                    placeholder="What did you expect to happen?"
                    className={textareaClass}
                  />
                </div>

                <div>
                  <label htmlFor="issue-actual" className={labelClass}>
                    Actual behaviour
                  </label>
                  <textarea
                    id="issue-actual"
                    name="actual"
                    maxLength={1500}
                    rows={3}
                    value={form.actual}
                    onChange={(event) =>
                      updateField("actual", event.target.value)
                    }
                    placeholder="What happened instead?"
                    className={textareaClass}
                  />
                </div>
              </fieldset>

              <div className="border-t border-[#eeeaf4]" />

              {/* Device information */}
              <fieldset className="space-y-5">
                <legend className="mb-4 text-sm font-bold text-[#302a3b]">
                  Device information
                </legend>

                <div>
                  <label htmlFor="issue-device" className={labelClass}>
                    Device model
                  </label>
                  <input
                    id="issue-device"
                    name="device"
                    type="text"
                    maxLength={100}
                    value={form.device}
                    onChange={(event) =>
                      updateField("device", event.target.value)
                    }
                    placeholder="e.g. Samsung Galaxy S24"
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="issue-android" className={labelClass}>
                      Android version
                    </label>
                    <input
                      id="issue-android"
                      name="androidVersion"
                      type="text"
                      maxLength={50}
                      value={form.androidVersion}
                      onChange={(event) =>
                        updateField("androidVersion", event.target.value)
                      }
                      placeholder="e.g. Android 15"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="issue-app-version" className={labelClass}>
                      MyLife app version
                    </label>
                    <input
                      id="issue-app-version"
                      name="appVersion"
                      type="text"
                      maxLength={50}
                      value={form.appVersion}
                      onChange={(event) =>
                        updateField("appVersion", event.target.value)
                      }
                      placeholder="e.g. 1.0.0"
                      className={inputClass}
                    />
                  </div>
                </div>
              </fieldset>

              {/* Notice */}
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
                  Prepare issue report
                  <Send
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>

                <p className="mt-3 text-center text-[11px] leading-5 text-[#9891a0]">
                  Issue reporting and secure submission will be enabled during
                  backend integration.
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
            Need more help?
          </h2>

          <p className="mt-2 text-sm text-[#827b8b]">
            Visit the Help Centre or browse frequently asked questions.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/help"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#e4dff0] bg-white px-5 text-sm font-semibold text-[#40394b] transition-colors hover:bg-[#f8f6fb]"
            >
              Help centre
              <ArrowUpRight size={15} />
            </Link>

            <Link
              href="/faq"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#7654e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#6845d8]"
            >
              Browse FAQs
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
