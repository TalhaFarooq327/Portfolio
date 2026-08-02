import { ArrowUp } from "lucide-react";
import { SiGithub, SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { CONTACTS } from "../data";

export function Footer() {
  return (
    <footer className="relative px-6 pb-12">
      <div className="mx-auto max-w-6xl">
        <div
          aria-hidden
          className="h-px w-full animate-pulse"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--glow-blue), var(--glow-purple), transparent)",
          }}
        />
        <div className="flex flex-col items-center justify-between gap-6 pt-10 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Talha Farooq. Built with React & Tailwind.
          </p>
          <div className="flex items-center gap-3">
            <a
              href={CONTACTS.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="glass flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:scale-110"
              style={{ color: "#a855f7", backgroundColor: "rgba(168, 85, 247, 0.12)" }}
            >
              <SiGithub size={17} />
            </a>
            <a
              href={CONTACTS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="glass flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:scale-110"
              style={{ color: "#0A66C2", backgroundColor: "rgba(10, 102, 194, 0.12)" }}
            >
              <FaLinkedin size={17} />
            </a>
            <a
              href={`mailto:${CONTACTS.email}`}
              aria-label="Email"
              className="glass flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:scale-110"
              style={{ color: "#EA4335", backgroundColor: "rgba(234, 67, 53, 0.12)" }}
            >
              <SiGmail size={17} />
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp size={15} /> Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
