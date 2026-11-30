import { motion } from "motion/react";
import { FileText, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ROLES = ["React Interfaces", "AI Applications", "Client Web Platforms"];

function Typing() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[i % ROLES.length];
    const delay = deleting ? 40 : text === full ? 1600 : 70;
    const t = setTimeout(() => {
      if (!deleting && text === full) return setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        return setI((v) => v + 1);
      }
      setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i]);

  return (
    <span className="text-gradient font-medium">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] animate-pulse bg-purple-400" />
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] flex-col items-center justify-center px-4 pt-32 pb-20 text-center"
    >
      <div className="mx-auto max-w-4xl flex flex-col items-center">
        {/* Main Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[6rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.05]"
        >
          Hi, I'm Talha Farooq
        </motion.h1>

        {/* Gradient Role Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-1 text-4xl sm:text-6xl md:text-7xl lg:text-[4.25rem] font-bold tracking-tight text-gradient leading-[1.08]"
        >
          Full-Stack & AI Engineer
        </motion.h2>

        {/* Subtitle / Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
        >
          I build modern web applications and AI-powered solutions with a focus on performance,
          usability, and clean design.
        </motion.p>

        {/* Animated Currently Crafting Line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-4 font-display text-sm sm:text-base tracking-wide text-slate-500 dark:text-slate-400"
        >
          Currently crafting <Typing />
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/projects"
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#3b82f6] px-7 py-3 text-sm sm:text-base font-medium text-white shadow-lg shadow-indigo-900/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-indigo-600/40 active:scale-[0.98]"
          >
            View Projects
          </Link>

          <a
            href="/talha-farooq-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#101626]/90 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-[#182035] dark:hover:text-white px-6 py-3 text-sm sm:text-base font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <FileText size={17} className="text-slate-600 dark:text-slate-300" />
            View Resume
          </a>

          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/5"
          >
            <Mail size={17} className="text-slate-500 dark:text-slate-400" />
            Contact Me
          </button>
        </motion.div>
      </div>
    </section>
  );
}
