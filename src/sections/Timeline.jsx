import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { TIMELINE } from "../data";
import { SectionHeading } from "../components/Section";

export function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="experience" className="relative px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Experience & Education" title="The road so far." />
        <div ref={ref} className="relative pl-10">
          <div className="absolute top-0 left-[13px] h-full w-px bg-glass-border" />
          <motion.div
            style={{
              scaleY,
              background: "linear-gradient(180deg, var(--glow-blue), var(--glow-purple))",
            }}
            className="absolute top-0 left-[13px] h-full w-px origin-top"
          />
          <div className="space-y-10">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="glass relative rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <span
                  className="absolute top-8 -left-[35px] h-3 w-3 rounded-full"
                  style={{
                    background: "linear-gradient(120deg, var(--glow-blue), var(--glow-purple))",
                    boxShadow: "0 0 18px color-mix(in oklab, var(--glow-purple) 70%, transparent)",
                  }}
                />
                <p className="font-display text-xs tracking-[0.25em] text-muted-foreground uppercase">
                  {item.period}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-glow-blue">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
