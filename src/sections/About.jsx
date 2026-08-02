import profile from "@/assets/profile.jpg";
import { Reveal, SectionHeading } from "../components/Section";

const STATS = [
  { value: "3+", label: "Shipped Projects" },
  { value: "AI", label: "Enthusiast" },
  { value: "React", label: "Developer" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="Engineering with intent." />
        <div className="grid gap-10 lg:grid-cols-[auto_1fr] items-center pt-20">
          <Reveal className="flex justify-center">
            <div className="relative group">

              {/* Circular Avatar Container */}
              <div className="relative h-60 w-60 sm:h-72 sm:w-72 overflow-hidden rounded-full border-4 border-background bg-card p-1 shadow-2xl">
                <img
                  src={profile}
                  alt="Portrait of Talha Farooq"
                  loading="lazy"
                  width={400}
                  height={400}
                  className="h-full w-full rounded-full object-cover object-[50%_20%] scale-125 transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* LinkedIn / GitHub Style Status Badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-1.5 shadow-lg">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">
                  Open for Opportunities
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                I'm a final-year Software Engineering student (2022–2026) at the{" "}
                <span className="text-foreground">
                  University of Management and Technology, Lahore
                </span>
                . I'm passionate about frontend development, React.js and AI applications — and
                most interested in solving real-world problems through software that feels fast,
                clear and considered.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.15 + i * 0.08}>
                  <div className="glass h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                    <p className="font-display text-3xl font-semibold text-gradient">{s.value}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
