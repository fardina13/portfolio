// components/Footer.jsx
// Next.js (App Router) + Tailwind CSS
// Dark mode: Tailwind "class" strategy (darkMode: "class" in tailwind.config)
// Logo: put your transparent PNG at /public/logo.png
// Font: Space Grotesk should already be applied globally in layout.js

import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/fardina13" },
  { label: "LinkedIn", href: "https://linkedin.com/in/fardina-absar" },
  { label: "Email", href: "mailto:fardinaabsar30@gmail.com" },
];

const linkClass =
  "text-sm text-slate-500 transition-colors duration-200 hover:text-[#7410B8] dark:text-slate-400 dark:hover:text-[#a855f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7410B8] rounded";

export default function Footer() {
  return (
    <footer className="relative border-t border-purple-300/50 bg-purple-100/30 backdrop-blur-[2px] dark:border-purple-500/20 dark:bg-[#7410B8]/10">
      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* Top row */}
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          {/* Left: logo + name + role */}
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center">
              <Image
                src="/Logo3.png"
                alt="Fardina Absar logo"
                width={40}
                height={40}
              />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                Fardina Absar
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Web Developer
              </p>
            </div>
          </div>

          {/* Middle: nav links */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: social links */}
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-purple-300/50 pt-6 dark:border-purple-500/20">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © 2026 Fardina Absar — All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}