// components/Contact.jsx
"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const ACCENT = "text-[#8E2DD6] dark:text-violet-300";
const HEADING = "text-[#2A0A45] dark:text-violet-50";
const MUTED = "text-slate-600 dark:text-violet-200/70";

// 👉 Formspree theke apnar form id boshan: https://formspree.io
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

const EMAIL = "fardinaabsar30@gmail.com";

const projectTypes = [
  "Full-stack web application",
  "Frontend / UI development",
  "Portfolio or business website",
  "Graphic design",
  "Internship / job opportunity",
  "Something else",
];

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.6",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

function MailIcon() {
  return (
    <svg {...iconProps} className={`h-7 w-7 shrink-0 ${ACCENT}`}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.54h.05c.53-1 1.83-2.04 3.77-2.04 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.99c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21h-4V9.75z" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg {...iconProps} strokeWidth="1.8" className={className}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg {...iconProps} strokeWidth="2" className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700 dark:text-violet-100">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

const fieldClass =
  "w-full rounded-lg border border-violet-200/80 bg-white px-5 py-4 text-sm text-[#2A0A45] outline-none transition placeholder:text-slate-400 focus:border-[#7410B8] focus:ring-2 focus:ring-[#7410B8]/30 dark:border-white/10 dark:bg-[#0d0618] dark:text-violet-50 dark:placeholder:text-violet-200/40 dark:focus:border-violet-400 dark:focus:ring-violet-400/30";

const labelClass = `mb-2.5 block text-sm font-medium ${HEADING}`;

function Required() {
  return <span className="ml-1.5 text-[#8E2DD6] dark:text-violet-400">*</span>;
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 py-20 md:py-24">
      {/* Same container as the navbar so the edges line up */}
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          {/* LEFT */}
          <div className="flex flex-col">
            <Reveal as="p" className="text-xs font-medium uppercase tracking-[0.25em]">
              <span className={ACCENT}>05 /</span>
              <span className={`ml-3 ${HEADING}`}>Let&apos;s connect</span>
            </Reveal>

            <Reveal delay={120}>
              <h2
                className={`mt-8 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-[2.75rem] ${HEADING}`}
              >
                From idea to inbox
                <br />
                <span className={ACCENT}>Let&apos;s make it real.</span>
              </h2>
            </Reveal>

            <Reveal
              as="p"
              delay={220}
              className={`mt-8 max-w-md text-base leading-[1.9] md:text-lg ${MUTED}`}
            >
              Have an idea, a challenge, or an opportunity?
              <br />
              Let&apos;s explore what we can build together.
            </Reveal>

            <Reveal delay={320} className="mt-12">
              <div className="flex items-center gap-4">
                <MailIcon />
                <div>
                  <p className={`text-[10px] font-medium uppercase tracking-[0.22em] ${MUTED}`}>
                    Email
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className={`mt-1 inline-block text-base transition-colors hover:text-[#8E2DD6] dark:hover:text-violet-300 ${MUTED}`}
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={420} className="mt-8">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href="https://github.com/fardina13"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center gap-2.5 text-sm font-medium transition-colors hover:text-[#8E2DD6] dark:hover:text-violet-300 ${HEADING}`}
                >
                  <GithubIcon />
                  GitHub
                  <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="https://linkedin.com/in/fardina-absar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center gap-2.5 text-sm font-medium transition-colors hover:text-[#8E2DD6] dark:hover:text-violet-300 ${HEADING}`}
                >
                  <LinkedinIcon />
                  LinkedIn
                  <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={520} className="mt-12">
              <div className={`inline-flex items-center gap-3 text-xs ${MUTED}`}>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                Open to thoughtful collaborations
              </div>
            </Reveal>
          </div>

          {/* RIGHT: form card */}
          <Reveal delay={200}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-violet-200/80 bg-violet-50/60 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Your name
                    <Required />
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="What should I call you?"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email address
                    <Required />
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="type" className={labelClass}>
                  What can I help with?
                  <Required />
                </label>
                <div className="relative">
                  <select
                    id="type"
                    name="project_type"
                    required
                    defaultValue=""
                    className={`${fieldClass} cursor-pointer appearance-none pr-12 invalid:text-slate-400 dark:invalid:text-violet-200/40`}
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t} className="text-[#2A0A45]">
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="message" className={labelClass}>
                  Tell me about it
                  <Required />
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="A little about your idea, your goals, and what you have in mind…"
                  className={`${fieldClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="group mt-8 flex w-full items-center justify-between rounded-lg bg-[#7410B8] px-6 py-5 text-base font-semibold text-white outline-none transition hover:bg-[#8E2DD6] focus-visible:ring-2 focus-visible:ring-[#8E2DD6] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 dark:focus-visible:ring-offset-[#0d0618]"
              >
                {status === "sending" ? "Sending…" : "Send message"}
                <ArrowUpRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <div aria-live="polite" className="mt-4 min-h-[1.25rem] text-sm">
                {status === "success" && (
                  <p className="text-emerald-600 dark:text-emerald-400">
                    Thank you! Your message has been sent. I&apos;ll get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-red-600 dark:text-red-400">
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}
              </div>

              <p className={`mt-2 text-xs leading-relaxed ${MUTED}`}>
                Your details are used only to respond to your inquiry. Messages are
                securely processed by Formspree.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}