import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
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
              className="glass rounded-full p-2.5 transition-transform hover:-translate-y-0.5"
            >
              <Github size={16} />
            </a>
            <a
              href={CONTACTS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="glass rounded-full p-2.5 transition-transform hover:-translate-y-0.5"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${CONTACTS.email}`}
              aria-label="Email"
              className="glass rounded-full p-2.5 transition-transform hover:-translate-y-0.5"
            >
              <Mail size={16} />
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
