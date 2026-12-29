"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const ACCENT = "text-[#8E2DD6] dark:text-violet-300";
const HEADING = "text-[#2A0A45] dark:text-violet-50";
const MUTED = "text-slate-600 dark:text-violet-200/70";

const projects = [
  {
    title: "RecipeHub",
    category: "Full-Stack",
    description: "A recipe sharing platform where food lovers can discover, share and save their favorite recipes.",
    tags: ["Next.js", "Tailwind CSS", "MongoDB"],
    image: "/projects/recipehub.png",
    link: "https://assignment-10-client-murex.vercel.app/",
  },
  {
    title: "DriveFleet",
    category: "Full-Stack",
    description: "A premium car rental platform with car browsing, easy booking and a personal bookings page.",
    tags: ["Next.js", "Tailwind CSS", "MongoDB"],
    image: "/projects/drivefleet.png",
    link: "https://assignment-9.vercel.app/",
  },
  {
    title: "QurbaniHat",
    category: "Full-Stack",
    description: "A livestock booking platform to explore healthy cows and goats from trusted farms across Bangladesh.",
    tags: ["Next.js", "Tailwind CSS"],
    image: "/projects/qurbanihat.png",
    link: "https://assignment-8-fardina.netlify.app/",
  },
    {
    title: "TechWave",
    category: "Frontend",
    description: "A responsive landing page for a tech podcast with featured episodes, host profile and listening links.",
    tags: ["HTML", "CSS"],
    image: "/projects/techwave.png",
    link: "https://fardina13.github.io/assignment-2/",
  },
  {
    title: "Personal Knowledge Vault",
    category: "Frontend",
    description: "A clean landing page for a structured note-taking app that turns scattered notes into connected knowledge.",
    tags: ["HTML", "Tailwind CSS"],
    image: "/projects/knowledge-vault.png",
    link: "https://fardina13.github.io/assignment-1/",
  },
];

const INITIAL_COUNT = 3;
const STEP = 3;

const CARD =
  "group flex h-full flex-col overflow-hidden rounded-2xl border border-violet-200 bg-white transition-colors duration-3000 ease-out hover:border-violet-400 dark:border-white/10 dark:bg-[#150b24] dark:hover:border-violet-300/70";

const IMAGE =
  "object-cover object-top transition-transform duration-[2500ms] ease-out group-hover:scale-110";
const TAG =
  "rounded-md border border-violet-200 px-2.5 py-1 text-xs text-[#8E2DD6] dark:border-white/10 dark:text-violet-300";

const MORE_BTN =
  "rounded-xl border border-violet-300 px-8 py-3 text-sm font-semibold transition-colors duration-300 hover:border-[#8E2DD6] dark:border-white/15 dark:hover:border-violet-300";

export default function Projects() {
  const [visible, setVisible] = useState(INITIAL_COUNT);
  const shown = projects.slice(0, visible);

  return (
    <section id="projects" className="scroll-mt-16 py-20 md:py-24">
      {/* Same container as the navbar so the edges line up */}
      <div className="mx-auto max-w-6xl px-5">
        <Reveal as="p" className="text-xs font-medium uppercase tracking-[0.25em]">
          <span className={ACCENT}>03 /</span>
          <span className={`ml-3 ${HEADING}`}>My Work</span>
        </Reveal>

        <Reveal delay={120}>
          <h2 className={`mt-8 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-[2.75rem] ${HEADING}`}>
            From concept to
            <br />
            <span className={ACCENT}>deployment.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 120} className="h-full">
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={CARD}>
                <div className="relative aspect-[16/10] overflow-hidden bg-violet-100 dark:bg-[#1d1033]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={IMAGE}
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className={MUTED}>{project.category}</span>
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      Live
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between">
                    <h3 className={`text-2xl font-semibold ${HEADING}`}>{project.title}</h3>
                    <span className="text-sm text-slate-400 dark:text-slate-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className={`mt-3 text-sm leading-relaxed ${MUTED}`}>{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className={TAG}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={`mt-auto flex items-center justify-between border-t border-violet-100 pt-5 text-sm font-medium dark:border-white/10 ${HEADING}`}>
                    <span>View live site</span>
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {projects.length > INITIAL_COUNT && (
          <Reveal>
            <div className="mt-12 flex flex-col items-center gap-5">
              <p className={`text-sm ${MUTED}`}>
                Showing {shown.length} of {projects.length} projects
              </p>
              {visible < projects.length && (
                <button onClick={() => setVisible((v) => v + STEP)} className={`${MORE_BTN} ${HEADING}`}>
                  Show more projects ↓
                </button>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}