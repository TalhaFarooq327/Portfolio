import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, ArrowRight, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionHeading } from "../components/Section";
import { PROJECTS, PROJECT_CATEGORIES } from "../data";
import { TECH_DETAILS } from "../techDetails";

function ProjectMedia({ project, isWide }) {
  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-[1.5rem] bg-slate-950/5 dark:bg-slate-950/60 border border-black/5 dark:border-white/5 ${
        isWide ? "lg:self-center" : ""
      }`}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} interface preview`}
          loading="lazy"
          decoding="async"
          width={1280}
          height={720}
          className="h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-[#161c2e] to-[#231942] p-6 text-center text-white">
          <div aria-hidden className="grid-lines absolute inset-0 opacity-40" />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-slate-200">
              <Globe size={13} className="text-sky-400" />
              {project.domain || "Live Production Site"}
            </span>
            <p className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {project.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function Projects({ featuredOnly = false }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const projectsToDisplay = featuredOnly
    ? PROJECTS.filter((p) => p.featured)
    : activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={featuredOnly ? "Featured Work" : "Selected Work"}
          title={featuredOnly ? "Featured Projects." : "Projects worth showing."}
        />

        {!featuredOnly && (
          <div className="mb-10 flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-white shadow-sm"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(120deg, var(--glow-blue), var(--glow-purple))",
                        }
                      : undefined
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {projectsToDisplay.map((p, i) => {
            const isWide = featuredOnly ? Boolean(p.wide) : i === 0 && activeCategory === "all";
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={isWide ? "lg:col-span-2" : ""}
              >
                <div className="glass group h-full overflow-hidden rounded-[2rem] p-3 transition-shadow duration-500 hover:glow-shadow">
                  <div
                    className={`grid h-full gap-2 ${isWide ? "lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-4" : ""}`}
                  >
                    <ProjectMedia project={p} isWide={isWide} />

                    <div className="flex h-full flex-col p-4 sm:p-5">
                      {(p.role || p.year) && (
                        <div className="mb-3 flex items-center justify-between gap-3">
                          {p.role && (
                            <span className="rounded-full border border-glass-border bg-secondary/50 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-foreground/85">
                              {p.role}
                            </span>
                          )}
                          {p.year && (
                            <span className="shrink-0 font-display text-xs tracking-widest text-muted-foreground">
                              {p.year}
                            </span>
                          )}
                        </div>
                      )}

                      <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                        {p.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {p.description}
                      </p>

                      <ul className="mt-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {p.stack.map((s) => {
                          const detail = TECH_DETAILS[s];
                          const Icon = detail?.icon;
                          const color = detail?.color;
                          return (
                            <span
                              key={s}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 bg-secondary/40 px-2.5 py-1 text-[11px] text-slate-600 dark:text-slate-300 transition-all duration-200 hover:scale-105"
                            >
                              {Icon && <Icon className="h-3 w-3 shrink-0" style={{ color }} />}
                              {s}
                            </span>
                          );
                        })}
                      </div>

                      {(p.liveDemo || p.github) && (
                        <div className="mt-auto flex flex-wrap gap-3 pt-7">
                          {p.liveDemo && (
                            <a
                              href={p.liveDemo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                              style={{
                                background:
                                  "linear-gradient(120deg, var(--glow-blue), var(--glow-purple))",
                              }}
                            >
                              <ExternalLink size={14} /> Live Demo
                            </a>
                          )}
                          {p.github && (
                            <a
                              href={p.github}
                              target="_blank"
                              rel="noreferrer"
                              className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                              </svg>
                              GitHub
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {featuredOnly && (
          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 px-8 py-3.5 text-base font-semibold text-purple-600 dark:text-purple-300 transition-all duration-300 hover:scale-[1.03]"
            >
              View All Projects ({PROJECTS.length}) <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
