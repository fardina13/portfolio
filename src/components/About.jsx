// components/About.jsx
// Next.js + Tailwind CSS. Assumes darkMode: "class" and Space Grotesk set as font-sans.

import Reveal from "@/components/Reveal";

const ACCENT = "text-[#8E2DD6] dark:text-violet-300"; // accent violet (light) / lavender (dark)
const HEADING = "text-[#2A0A45] dark:text-violet-50"; // deep violet ink (light) / soft lavender white (dark)
const MUTED = "text-slate-600 dark:text-violet-200/70"; // body text, tinted to match palette

const iconClass = `h-5 w-5 shrink-0 ${ACCENT}`;
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.6",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

function GraduationCapIcon() {
  return (
    <svg {...iconProps} className={iconClass}>
      <path d="M2 9l10-5 10 5-10 5L2 9z" />
      <path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" />
      <path d="M22 9v6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg {...iconProps} className={iconClass}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.6" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg {...iconProps} className={iconClass}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      {...iconProps}
      strokeWidth="1.8"
      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 py-20 md:py-24">
      {/* Same container as the navbar so the edges line up */}
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          {/* LEFT */}
          <div className="flex flex-col">
            <Reveal
              as="p"
              className="text-xs font-medium uppercase tracking-[0.25em]"
            >
              <span className={ACCENT}>01 /</span>
              <span className={`ml-3 ${HEADING}`}>Me behind the code</span>
            </Reveal>

            <Reveal delay={120}>
              <h2
                className={`mt-8 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-[2.75rem] ${HEADING}`}
              >
                A mind for logic.
                <br />
                <span className={ACCENT}>An eye for detail.</span>
              </h2>
            </Reveal>

            <div className="mt-12 lg:mt-20">
              <Reveal delay={240}>
                {/* Georgia italic signature, separate from the Space Grotesk text */}
                <p
                  className={`font-[Georgia,'Times_New_Roman',serif] text-lg italic md:text-4xl ${ACCENT}`}
                >
                  Fardina Absar
                </p>
              </Reveal>
              <Reveal delay={340}>
                <p
                  className={`mt-4 text-[11px] uppercase tracking-[0.22em] ${MUTED}`}
                >
                  Web · Hardware · Design
                </p>
              </Reveal>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col">
            <Reveal
              as="p"
              delay={100}
              className={`text-lg font-medium leading-relaxed md:text-xl md:leading-[1.65] ${HEADING}`}
            >
              Hello! I&apos;m Fardina Absar. I&apos;m a Full-Stack Web Developer
              with an academic background in Electrical and Electronic
              Engineering and a passion for both technology and visual
              creativity.
            </Reveal>

            <div
              className={`mt-5 space-y-5 text-sm leading-[1.8] md:text-base ${MUTED}`}
            >
              <Reveal as="p" delay={220}>
                My journey has taken me from engineering and programming to
                graphic design, and eventually to web development.
              </Reveal>
              <Reveal as="p" delay={280}>
                My programming journey started with C++ during my university
                studies, and I built projects with Arduino Uno, mastering
                micro-electronics, which introduced me to the relationship
                between software and hardware. Later, I worked on various visual
                design projects, including flyers, book covers, social media
                creatives, and logo designs, using Adobe Illustrator.
              </Reveal>
              <Reveal as="p" delay={340}>
                At present, my work revolves around the MERN stack and modern web
                technologies. I enjoy working across the whole development
                process: shaping user interfaces, building backend logic,
                integrating APIs, and managing data to bring complete
                applications together.
              </Reveal>
              <Reveal as="p" delay={460}>
                My engineering background has shaped the way I approach problems:
                think critically, break complexity into smaller pieces, and find
                practical solutions. I value clean code, meaningful user
                experiences, and the process of figuring out how things work
                behind the scenes.
              </Reveal>
            </div>

            <Reveal
              delay={580}
              className="mt-8 border-t border-violet-200/70 pt-6 dark:border-white/10"
            >
              <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <li className="flex items-center gap-2.5">
                  <GraduationCapIcon />
                  <span className={`text-xs ${MUTED}`}>
                    B.Sc. in Electrical &amp; Electronic Engineering · USTC
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <PinIcon />
                  <span className={`text-xs ${MUTED}`}>Connecting across borders</span>
                </li>
              </ul>

              <a
                href="#projects"
                className={`group mt-6 inline-flex items-center gap-2.5 rounded-sm text-sm font-medium outline-none transition-colors hover:text-[#8E2DD6] focus-visible:ring-2 focus-visible:ring-[#8E2DD6] md:text-base dark:hover:text-violet-300 ${HEADING}`}
              >
                Explore my background
                <ArrowUpRightIcon />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}