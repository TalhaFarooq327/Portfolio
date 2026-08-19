import { motion } from "motion/react";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import psoriasis from "@/assets/project-psoriasis.jpg";
import todo from "@/assets/project-todo.jpg";
import calculator from "@/assets/project-calculator.jpg";
import { SectionHeading } from "../components/Section";
import EmotionsJar from "@/assets/Emotions-Jar.png";
import Solarium from "@/assets/solarium-shutters-and-blinds.jpg";
import MovieVerse from "@/assets/MovieVerse.png";
import { TECH_DETAILS } from "../techDetails";

const ALL_PROJECTS = [
  {
    title: "Psoriasis AI",
    featured: true,
    image: psoriasis,
    description:
      "An AI-powered web application that detects psoriasis from skin images using deep learning.",
    stack: [
      "React.js",
      "FastAPI",
      "Python",
      "TensorFlow",
      "Keras",
      "Supabase",
      "Netlify",
      "Hugging Face",
    ],
    features: [
      "Trained and deployed a deep learning model for real-time psoriasis detection from skin images",
      "Built a responsive React.js frontend integrated with a FastAPI backend",
      "Implemented secure authentication and data management with Supabase",
      "Deployed via Netlify and Hugging Face for public access",
    ],
    liveDemo: "https://psoriasisai.netlify.app/",
    github: "https://github.com/TalhaFarooq327/Psoriasis-AI",
  },

  {
    title: "Solarium Shutters & Blinds",
    featured: false,
    inProgress: true,
    image: Solarium,
    description:
      "A luxury bespoke shutters & blinds business web application with a full product showcase, quote request system, and automated email dispatch.",
    stack: ["React.js", "Vite", "Tailwind CSS", "JavaScript", "Resend API", "Hostinger"],
    features: [
      "Custom hash-based routing without third-party routers for smooth navigation across product pages and views",
      "Deep-dive product pages with image carousels, tabbed specs, and lightbox previews",
      "Automated quote system with dual email dispatch for instant admin lead alerts and branded customer confirmations",
    ],
    liveDemo: "https://solarium-shutters-and-blinds.vercel.app/",
    github: "https://github.com/TalhaFarooq327/Solarium-shutters-and-blinds",
  },

  {
    title: "MovieVerse",
    featured: false,
    image: MovieVerse,
    description:
      "A modern movie discovery and streaming web application built with React.js, featuring real-time search, genre filtering, detailed movie information, trailers, recommendations, and a custom HD streaming player.",
    stack: ["React.js", "Vite", "Vanilla CSS", "JavaScript", "TMDB API", "VidSrc API", "Vercel"],
    features: [
      "Developed a modern movie discovery web application featuring trending content, genre filtering, and real-time search.",
      "Integrated the TMDB API to display detailed movie information, including ratings, cast, trailers, budget, revenue, and recommendations.",
      "Built a custom movie player with multiple server options, reload functionality, automatic server switching, and Cinema Mode.",
      "Implemented responsive navigation, a glassmorphic mobile menu, skeleton loading states, and smooth UI animations.",
    ],
    liveDemo: "https://movie-verse-silk.vercel.app/",
    github: "https://github.com/TalhaFarooq327/Movie-Verse",
  },

  {
    title: "Emotions Jar",
    featured: false,
    image: EmotionsJar,
    description:
      "A reflective app that pairs emotional states with relevant Quranic verses, offering a moment of comfort and perspective.",
    stack: ["React.js", "Vite", "JavaScript", "CSS"],
    features: [
      "Matches emotions to verses using a randomized selection engine",
      "Custom themes and colors for each emotion",
      "Clean, modern UI with smooth animations",
      "Fully accessible design",
    ],
    liveDemo: "https://emotions-jar.vercel.app/",
    github: "https://github.com/TalhaFarooq327/Emotions-Jar",
  },

  {
    title: "Todo App",
    featured: false,
    image: todo,
    description: "A focused task manager built around fast input and calm, distraction-free UI.",
    stack: ["React.js", "JavaScript", "CSS3"],
    features: ["Add tasks", "Delete tasks", "Mark tasks as completed", "Responsive UI"],
    liveDemo: "https://to-do-list-with-react-chi.vercel.app/",
    github: "https://github.com/TalhaFarooq327/ToDo-List-with-React",
  },
  {
    title: "Calculator App",
    featured: false,
    image: calculator,
    description: "An expression-based calculator with instant feedback and a clean interface.",
    stack: ["JavaScript", "HTML5", "CSS3"],
    features: [
      "Real-time calculations",
      "Expression evaluation",
      "Clean user interface",
      "Show history",
    ],
    liveDemo: "https://calculator-snowy-tau-29.vercel.app/",
    github: "https://github.com/TalhaFarooq327/Calculator",
  },
];

export function Projects({ featuredOnly = false }) {
  const projectsToDisplay = featuredOnly
    ? ALL_PROJECTS.filter((p) => p.featured || p.inProgress)
    : ALL_PROJECTS;

  return (
    <section id="projects" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={featuredOnly ? "Featured Work" : "All Projects"}
          title={featuredOnly ? "Featured Project." : "Projects worth showing."}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projectsToDisplay.map((p, i) => {
            const isWide = p.featured || p.inProgress;
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={isWide ? "lg:col-span-2" : ""}
              >
                <div className="glass group h-full overflow-hidden rounded-[2rem] p-2 transition-shadow duration-500 hover:glow-shadow">
                  <div
                    className={`grid h-full gap-2 ${isWide ? "lg:grid-cols-[1.25fr_0.75fr]" : ""}`}
                  >
                    <div className="relative overflow-hidden rounded-[1.6rem] bg-slate-900/5 dark:bg-slate-900/30">
                      <img
                        src={p.image}
                        alt={`${p.title} interface preview`}
                        loading="lazy"
                        width={1200}
                        height={800}
                        className="h-60 sm:h-64 w-full object-fit object-center transition-transform duration-700 group-hover:scale-105 lg:h-full"
                      />
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                        {p.featured && (
                          <span className="glass rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-slate-900 dark:text-white">
                            Featured
                          </span>
                        )}
                        {p.inProgress && (
                          <span className="glass flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400 backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
                            </span>
                            In Progress
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col p-6">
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

                      <div className="mt-7 flex flex-wrap gap-3 pt-1">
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
                      </div>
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
              View All Projects ({ALL_PROJECTS.length}) <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
