import profile from "@/assets/profile.jpg";
import { Reveal, SectionHeading } from "../components/Section";

const STATS = [
  { value: "3+", label: "Shipped Projects" },
  { value: "AI", label: "Enthusiast" },
  { value: "React", label: "Developer" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="Engineering with intent." />
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="glass glow-shadow overflow-hidden rounded-[2rem] p-2">
            <img
              src={profile}
              alt="Portrait of Talha Farooq"
              loading="lazy"
              width={800}
              height={1000}
              className="h-full w-full rounded-[1.6rem] object-cover"
            />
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
