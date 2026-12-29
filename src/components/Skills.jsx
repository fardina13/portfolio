// components/Skills.jsx
// Next.js + Tailwind CSS. Same container, colors and Reveal as About.jsx / Navbar.jsx.
import Reveal from "@/components/Reveal";
import { Layers, Code2, Server, Database, Terminal, PenTool } from "lucide-react";

const ACCENT = "text-[#8E2DD6] dark:text-violet-300";
const HEADING = "text-[#2A0A45] dark:text-violet-50";
const MUTED = "text-slate-600 dark:text-violet-200/70";

const SKILLS = [
  { icon: Layers, title: "Full-Stack", tagline: "Ideas, shipped end to end.",
    chips: ["MERN Stack", "Next.js", "REST APIs", "Responsive Design"] },
  { icon: Code2, title: "Frontend", tagline: "Interfaces built for people.",
    chips: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS"] },
  { icon: Server, title: "Backend", tagline: "The logic behind the experience.",
    chips: ["Node.js", "Express.js", "REST APIs"] },
  { icon: Database, title: "Databases", tagline: "Structure that makes data useful.",
    chips: ["MongoDB", "Database Design"] },
  { icon: Terminal, title: "Developer tools", tagline: "A considered development workflow.",
    chips: ["Git", "GitHub", "VS Code"] },
  { icon: PenTool, title: "Design", tagline: "Clean visuals with purpose.",
    chips: ["Adobe Illustrator", "Figma", "Canva"] },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-20 md:py-24">
      {/* Same container as the navbar so the edges line up */}
      <div className="mx-auto max-w-6xl px-5">
        <Reveal
          as="p"
          className="text-xs font-medium uppercase tracking-[0.25em]"
        >
          <span className={ACCENT}>02 /</span>
          <span className={`ml-3 ${HEADING}`}>My toolkit</span>
        </Reveal>

        <Reveal delay={120}>
          <h2
            className={`mt-8 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-[2.75rem] ${HEADING}`}
          >
            From database to design.
            <br />
            <span className={ACCENT}>Every layer, covered.</span>
          </h2>
        </Reveal>

        {/* 3 columns desktop, 2 tablet, 1 mobile */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map(({ icon: Icon, title, tagline, chips }, i) => (
            <Reveal key={title} delay={i * 100} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-violet-200/70 bg-white/60 p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <Reveal delay={i * 100 + 100}>
                  <Icon className={`h-6 w-6 ${ACCENT}`} strokeWidth={1.6} aria-hidden="true" />
                </Reveal>
                <Reveal delay={i * 100 + 180}>
                  <h3 className={`mt-5 text-lg font-medium ${HEADING}`}>{title}</h3>
                  <p className={`mt-1.5 text-sm ${MUTED}`}>{tagline}</p>
                </Reveal>
                <div className="mt-5 flex flex-wrap gap-2">
                  {chips.map((chip, j) => (
                    <Reveal key={chip} delay={i * 100 + 260 + j * 60}>
                      <span className={`inline-block rounded-md border border-violet-200/70 bg-violet-50 px-2.5 py-1 text-xs dark:border-white/10 dark:bg-white/5 ${MUTED}`}>
                        {chip}
                      </span>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}