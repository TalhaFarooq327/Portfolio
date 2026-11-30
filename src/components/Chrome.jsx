import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** Thin gradient progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, background: "linear-gradient(90deg, var(--glow-blue), var(--glow-purple))" }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
    />
  );
}

/** Brief intro veil shown once per browser session without blocking reloads. */
export function LoadingScreen() {
  const [done, setDone] = useState(() => {
    try {
      return sessionStorage.getItem("tf_intro_seen") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => {
      setDone(true);
      try {
        sessionStorage.setItem("tf_intro_seen", "1");
      } catch {
        // Ignore storage errors in private browsing
      }
    }, 450);
    return () => clearTimeout(t);
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.span
              className="font-display text-2xl tracking-[0.4em] text-gradient"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              TF
            </motion.span>
            <div className="h-px w-36 overflow-hidden bg-glass-border">
              <motion.div
                className="h-full"
                style={{
                  background: "linear-gradient(90deg, var(--glow-blue), var(--glow-purple))",
                }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
