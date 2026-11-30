import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Moon, Sun, Menu, X, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../data";

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [activeTab, setActiveTab] = useState("home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    if (location.pathname === "/projects") {
      setActiveTab("projects");
      return;
    }

    let rafId = null;

    const updateActiveFromScroll = () => {
      rafId = null;
      if (window.scrollY < 150) {
        setActiveTab("home");
        return;
      }

      const scrollPos = window.scrollY + 250;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const link = NAV_LINKS[i];
        if (link.id === "home") continue;
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(link.id);
          break;
        }
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActiveFromScroll);
      }
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  const go = (id) => {
    setOpen(false);
    if (id === "projects") {
      setActiveTab("projects");
      navigate("/projects");
      return;
    }

    setActiveTab(id);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        if (id === "home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }, 100);
    } else {
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  const handleLogoClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`glass flex w-full max-w-3xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 ${
          scrolled ? "glow-shadow border-white/20" : ""
        }`}
      >
        <button
          onClick={handleLogoClick}
          className="ml-2 font-display text-sm font-semibold tracking-[0.25em] text-gradient cursor-pointer"
        >
          TALHA
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => {
            const isActive = activeTab === l.id;
            return (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#252c3d] text-white border border-white/15 shadow-sm"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {l.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <a
            href="/talha-farooq-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-glass-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <FileText size={13} />
            Resume
          </a>
          <button
            aria-label="Toggle theme"
            onClick={() => setDark((d) => !d)}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute top-16 w-[calc(100%-2rem)] max-w-3xl rounded-2xl p-2 md:hidden"
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`block w-full rounded-xl px-4 py-3 text-left text-sm transition-colors ${
                activeTab === l.id
                  ? "bg-secondary text-foreground font-medium"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {l.label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}
