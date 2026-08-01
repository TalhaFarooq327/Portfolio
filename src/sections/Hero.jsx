import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import heroArt from "@/assets/hero-3d.jpg";
import { CONTACTS } from "../data";

const ROLES = ["React Interfaces", "AI Applications", "Clean Design Systems"];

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
    <span className="text-gradient">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] animate-pulse bg-glow-purple" />
    </span>
  );
}

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useSpring(mx, { stiffness: 60, damping: 20 });
  const gy = useSpring(my, { stiffness: 60, damping: 20 });
  const tiltX = useTransform(gy, [-400, 400], [8, -8]);
  const tiltY = useTransform(gx, [-400, 400], [-8, 8]);

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section
      id="home"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left - r.width / 2);
        my.set(e.clientY - r.top - r.height / 2);
      }}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pt-32 pb-20"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] rounded-full opacity-25 blur-[120px]"
        style={{ x: gx, y: gy, translateX: "-50%", translateY: "-50%", background: "var(--glow-blue)", willChange: "transform" }}
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground"
          >
            <Sparkles size={13} className="text-glow-purple" />
            Talha Farooq · Lahore, Pakistan
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-[clamp(3rem,10vw,7rem)] leading-[0.92] font-semibold"
          >
            Web
            <br />
            <span className="text-gradient">Developer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I build modern web applications and AI-powered solutions with a focus on performance,
            usability, and clean design.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 font-display text-sm tracking-wide text-muted-foreground"
          >
            Currently crafting <Typing />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => go("projects")}
              className="group glow-shadow relative overflow-hidden rounded-full px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              style={{ background: "linear-gradient(120deg, var(--glow-blue), var(--glow-purple))" }}
            >
              View Projects
            </button>
            <a
              href="/talha-farooq-resume.pdf"
              download
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5"
            >
              <Download size={15} /> Download Resume
            </a>
            <a
              href={`mailto:${CONTACTS.email}`}
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail size={15} /> Contact Me
            </a>
          </motion.div>
        </div>


        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1000, willChange: "transform" }}
          className="glass glow-shadow relative overflow-hidden rounded-[2rem] p-2"
        >
          <img
            src={heroArt}
            alt="Abstract 3D illustration of glowing code panels"
            width={1200}
            height={1200}
            className="h-full w-full rounded-[1.6rem] object-cover"
          />
          <div className="glass absolute bottom-5 left-5 rounded-2xl px-4 py-3 font-display text-xs tracking-wide">
            <span className="text-glow-blue">const</span> focus ={" "}
            <span className="text-glow-purple">"performance"</span>
          </div>
        </motion.div>

      </div>

      {/*  
      <motion.button
        onClick={() => go("about")}
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 0.8, duration: 0.4, y: { repeat: Infinity, duration: 2.4, ease: "easeInOut", delay: 0.8 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown size={18} />
      </motion.button>
      */}
    </section>
  );
}
