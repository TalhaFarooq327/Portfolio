import { motion } from "motion/react";
import { STACK_GROUPS } from "../data";
import { SectionHeading } from "../components/Section";
import { TECH_DETAILS } from "../techDetails";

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
