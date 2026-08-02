import { motion } from "motion/react";
import { STACK_GROUPS } from "../data";
import { SectionHeading } from "../components/Section";

// Import brand icons from react-icons
import {
  SiReact,
  SiHtml5,
  SiTailwindcss,
  SiJavascript,
  SiFastapi,
  SiPython,
  SiMysql,
  SiSupabase,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiVercel,
  SiNetlify,
  SiHuggingface,
  SiSelenium,
  SiDocker,
  SiPostman,
  SiCplusplus,
  SiC,
  SiEmailjs,
} from "react-icons/si";
import { FaJava, FaCss3Alt } from "react-icons/fa";

// Map technology names to their corresponding icons and brand colors
const TECH_DETAILS = {
  "React.js": { icon: SiReact, color: "#61DAFB" },
  "HTML5": { icon: SiHtml5, color: "#E34F26" },
  "CSS3": { icon: FaCss3Alt, color: "#1572B6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "JavaScript": { icon: SiJavascript, color: "#F7DF1E" },
  "FastAPI": { icon: SiFastapi, color: "#009688" },
  "Python": { icon: SiPython, color: "#3776AB" },
  "MySQL": { icon: SiMysql, color: "#4479A1" },
  "Supabase": { icon: SiSupabase, color: "#3ECF8E" },
  "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
  "Git": { icon: SiGit, color: "#F05032" },
  "GitHub": { icon: SiGithub, color: "#a855f7" },
  "Vercel": { icon: SiVercel, color: "#38bdf8" },
  "Netlify": { icon: SiNetlify, color: "#00C7B7" },
  "Hugging Face": { icon: SiHuggingface, color: "#FFD21E" },
  "Selenium": { icon: SiSelenium, color: "#43B02A" },
  "Docker": { icon: SiDocker, color: "#2496ED" },
  "Postman": { icon: SiPostman, color: "#FF6C37" },
  "Java": { icon: FaJava, color: "#ED8B00" },
  "C++": { icon: SiCplusplus, color: "#00599C" },
  "C": { icon: SiC, color: "#A8B9CC" },
  "EmailJS": { icon: SiEmailjs, color: "#007BFF" },
};

export function TechStack() {
  return (
    <section id="stack" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Tech Stack" title="Tools I reach for." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STACK_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-3xl p-6"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
                style={{ background: "var(--glow-purple)" }}
              />
              <h3 className="font-display text-lg font-semibold">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const detail = TECH_DETAILS[item];
                  const Icon = detail?.icon;
                  const color = detail?.color;

                  return (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-secondary/40 px-3 py-1.5 text-xs text-muted-foreground transition-all duration-300 group-hover:text-foreground hover:scale-105"
                    >
                      {Icon && (
                        <Icon
                          className="h-3.5 w-3.5 shrink-0 transition-transform duration-300"
                          style={{ color: color }}
                        />
                      )}
                      <span>{item}</span>
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}