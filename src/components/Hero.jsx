"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "./hero.css";

/* Same container as Navbar.jsx (max-w-6xl, px-5) so the logo, hero text
   and right edge all line up. Change both together if you ever resize it. */
const CONTAINER = "mx-auto w-full max-w-6xl px-5";

const PHRASES = [
  "Building Full-Stack Web Applications with the MERN Stack.",
  "Designing Visual Experiences with Adobe Illustrator.",
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/fardina13",
    external: true,
    icon: (
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fardina-absar",
    external: true,
    icon: (
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    ),
  },
  {
    label: "Email",
    href: "mailto:fardinaabsar30@gmail.com",
    external: false,
    icon: (
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13Zm2.4-.1L12 11.6l7.6-6.2H4.4Zm15.6 2.2-7.37 6a1 1 0 0 1-1.26 0L4 7.6v10.9c0 .28.22.5.5.5h15a.5.5 0 0 0 .5-.5V7.6Z" />
    ),
  },
];

/* Types a phrase, holds, erases it, then types the next one. */
function useTypewriter(phrases, { typeMs = 55, eraseMs = 28, holdMs = 1800 } = {}) {
  const [text, setText] = useState("");

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // No typing animation for people who prefer reduced motion
    if (reduceMotion) {
      let k = 0;
      setText(phrases[0]);
      const id = setInterval(() => {
        k = (k + 1) % phrases.length;
        setText(phrases[k]);
      }, 3500);
      return () => clearInterval(id);
    }

    let phraseIndex = 0;
    let charCount = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const full = phrases[phraseIndex];
      if (!deleting) {
        charCount += 1;
        setText(full.slice(0, charCount));
        if (charCount === full.length) {
          deleting = true;
          timer = setTimeout(tick, holdMs);
          return;
        }
        timer = setTimeout(tick, typeMs);
      } else {
        charCount -= 1;
        setText(full.slice(0, charCount));
        if (charCount === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, eraseMs);
      }
    };

    timer = setTimeout(tick, 1100); // start after the entrance animation
    return () => clearTimeout(timer);
  }, [phrases, typeMs, eraseMs, holdMs]);

  return text;
}

function scrollToSection(e, id) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ArrowUpRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Hero() {
  const typed = useTypewriter(PHRASES);

  return (
    <section
      id="home"
      className="hero relative flex min-h-[100svh] w-full items-center pb-16 pt-28"
    >
      <div className={`${CONTAINER} grid items-start gap-12 lg:grid-cols-2 lg:gap-8`}>
        {/* ---------------- Left ---------------- */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:pt-16">
          <p className="hero-rise text-lg sm:text-xl" style={{ "--i": 0 }}>
            Hello! I&apos;m <span className="hero-name font-semibold">Fardina Absar.</span>
          </p>

          {/* Full text for screen readers, animated text is decorative */}
          <h1
            className="hero-rise mt-4 min-h-[2.2em] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]"
            style={{ "--i": 1 }}
            aria-label={PHRASES.join(". ")}
          >
            <span className="hero-typed" aria-hidden="true">
              {typed}
              <span className="hero-cursor" />
            </span>
          </h1>

          <p
            className="hero-rise hero-muted mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ "--i": 2 }}
          >
            I build fast, responsive web applications with React, Next.js,
            Express.js and MongoDB, and design clean, user-friendly interfaces.
          </p>

          <div className="hero-rise mt-9 flex flex-wrap gap-4" style={{ "--i": 3 }}>
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              className="hero-btn hero-btn-primary"
            >
              View my projects <ArrowUpRight />
            </a>
            <a
              href="/Fardina_Absar_CV.pdf"
              download="Fardina_Absar_CV.pdf"
              className="hero-btn hero-btn-ghost hero-btn-download"
            >
              View my CV <DownloadIcon />
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="hero-btn hero-btn-ghost"
            >
              Let&apos;s connect <ArrowRight />
            </a>
          </div>

          <div className="hero-rise mt-9 flex items-center gap-4" style={{ "--i": 4 }}>
            <span className="hero-muted text-sm font-medium tracking-[0.2em]">CONNECT</span>
            <ul className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="hero-icon"
                    {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------------- Right ---------------- */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="hero-art">
            <div className="hero-circle" aria-hidden="true" />

            <div className="hero-leaf" aria-hidden="true">
              <Image src="/LeafSprig.png" alt="" fill sizes="120px" />
            </div>

            <div className="hero-avatar">
              <div className="hero-avatar-img">
                <Image
                  src="/ProfileAvater.png"
                  alt="Illustrated portrait of Fardina Absar"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 420px"
                />
              </div>
            </div>

            <div className="hero-heart" aria-hidden="true">
              <Image src="/HeartDoodle.png" alt="" fill sizes="60px" />
            </div>

            <div className="hero-sticks" aria-hidden="true">
              <Image src="/Sticks.png" alt="" fill sizes="60px" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}