// components/Education.jsx
// Next.js + Tailwind CSS. Same conventions as About.jsx.

import Reveal from "@/components/Reveal";

const ACCENT = "text-[#8E2DD6] dark:text-violet-300"; // accent violet (light) / lavender (dark)
const HEADING = "text-[#2A0A45] dark:text-violet-50"; // deep violet ink (light) / soft lavender white (dark)
const MUTED = "text-slate-600 dark:text-violet-200/70"; // body text, tinted to match palette

const CARD =
  "rounded-2xl border border-violet-200/70 bg-white/60 p-6 shadow-sm backdrop-blur-sm md:p-8 dark:border-white/10 dark:bg-white/5";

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
    <svg {...iconProps} className={`h-7 w-7 shrink-0 ${ACCENT}`}>
      <path d="M2 9l10-5 10 5-10 5L2 9z" />
      <path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" />
      <path d="M22 9v6" />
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

const courses = [
  {
    title: "Full-Stack Web Development Course",
    institution: "Programming Hero",
    href: "https://www.programming-hero.com/",
    line: "Built real-world projects with the MERN stack and submitted every assignment through Git.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "Express.js",
      "Node.js",
      "MongoDB",
      "GitHub",
    ],
  },
  {
    title: "Graphic Design Course",
    institution: "Skill On Academy",
    href: "https://www.facebook.com/skillonn/",
    line: "Learned visual design fundamentals, then applied them through an internship and a junior designer role.",
    skills: ["Illustrator", "Canva", "Figma"],
  },
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-16 py-20 md:py-24">
      {/* Same container as the navbar so the edges line up */}
      <div className="mx-auto max-w-6xl px-5">
        {/* Label */}
        <Reveal
          as="p"
          className="text-xs font-medium uppercase tracking-[0.25em]"
        >
          <span className={ACCENT}>04 /</span>
          <span className={`ml-3 ${HEADING}`}>My journey</span>
        </Reveal>

        {/* Heading */}
        <Reveal delay={120}>
          <h2
            className={`mt-8 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-[2.75rem] ${HEADING}`}
          >
            From circuits to code.
            <br />
            <span className={ACCENT}>Always learning.</span>
          </h2>
        </Reveal>

        {/* Cards */}
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {/* LEFT: main degree card */}
          <Reveal delay={240} className="h-full">
            <div className={`${CARD} flex gap-5 md:gap-6`}>
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-violet-100 md:h-16 md:w-16 dark:bg-[#7410B8]/25">
                <GraduationCapIcon />
              </div>

              <div>
                <p
                  className={`text-[11px] font-medium uppercase tracking-[0.22em] ${ACCENT}`}
                >
                  Graduated 2018
                </p>
                <h3
                  className={`mt-3 text-xl font-semibold leading-snug md:text-2xl ${HEADING}`}
                >
                  B.Sc. in Electrical and Electronic Engineering
                </h3>
                <p className={`mt-2 text-sm md:text-base ${MUTED}`}>
                  University of Science and Technology Chittagong (USTC)
                </p>
                <p className={`mt-5 text-sm leading-[1.8] ${MUTED}`}>
                  CGPA 3.67. Built my problem-solving foundation with C++ and
                  Arduino Uno projects.
                </p>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: one big box */}
          <Reveal delay={320} className="h-full">
            <div className={`${CARD} h-full`}>
              <Reveal delay={400}>
                <p
                  className={`text-[11px] font-medium uppercase tracking-[0.22em] ${ACCENT}`}
                >
                  Still learning, still building.
                </p>
                <p className={`mt-3 text-sm leading-[1.8] md:text-base ${MUTED}`}>
                  After my degree, I kept growing through hands-on courses in
                  design and web development.
                </p>
              </Reveal>

              {courses.map((course, i) => (
                <Reveal key={course.title} delay={520 + i * 120}>
                  <div className="mt-6 border-t border-violet-200/70 pt-6 dark:border-white/10">
                    <h3
                      className={`text-lg font-semibold leading-snug md:text-xl ${HEADING}`}
                    >
                      {course.title}
                    </h3>

                    <a
                      href={course.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group mt-1.5 inline-flex items-center gap-2 rounded-sm text-sm font-medium outline-none transition-colors hover:text-[#8E2DD6] focus-visible:ring-2 focus-visible:ring-[#8E2DD6] dark:hover:text-violet-300 ${HEADING}`}
                    >
                      {course.institution}
                      <ArrowUpRightIcon />
                    </a>

                    <p className={`mt-3 text-sm leading-[1.8] ${MUTED}`}>
                      {course.line}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {course.skills.map((skill) => (
                        <li
                          key={skill}
                          className={`rounded-lg border border-violet-200/70 bg-violet-50/70 px-3 py-1.5 text-xs font-medium dark:border-white/10 dark:bg-white/5 ${ACCENT}`}
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}