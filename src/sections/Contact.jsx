import { SiGmail, SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { CONTACTS } from "../data";
import { Reveal, SectionHeading } from "../components/Section";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  message: z.string().trim().min(1, "Please write a message").max(1000),
});

const CARDS = [
  {
    icon: SiGmail,
    label: "Email",
    value: CONTACTS.email,
    href: `mailto:${CONTACTS.email}`,
    color: "#EA4335",
    bgGlow: "rgba(234, 67, 53, 0.12)",
  },
  {
    icon: SiGithub,
    label: "GitHub",
    value: "github.com/TalhaFarooq327",
    href: CONTACTS.github,
    color: "#a855f7",
    bgGlow: "rgba(168, 85, 247, 0.12)",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/talha-farooq327",
    href: CONTACTS.linkedin,
    color: "#0A66C2",
    bgGlow: "rgba(10, 102, 194, 0.12)",
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    const { name, email, message } = parsed.data;
    window.location.href = `mailto:${CONTACTS.email}?subject=${encodeURIComponent(
      `Portfolio message from ${name}`,
    )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
    toast.success("Opening your email client…");
  };

  const field =
    "w-full rounded-2xl border border-glass-border bg-secondary/30 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-glow-blue";

  return (
    <section id="contact" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Contact" title="Let's build something." />
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {CARDS.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass group flex items-center gap-4 rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                    style={{
                      color: c.color,
                      backgroundColor: c.bgGlow,
                      border: `1px solid ${c.color}33`,
                    }}
                  >
                    <c.icon size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                      {c.label}
                    </span>
                    <span className="block truncate text-sm">{c.value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="glass space-y-4 rounded-[2rem] p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  className={field}
                  placeholder="Your name"
                  aria-label="Your name"
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  className={field}
                  placeholder="Email address"
                  aria-label="Email address"
                  type="email"
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <textarea
                className={`${field} min-h-40 resize-none`}
                placeholder="Tell me about your project…"
                aria-label="Message"
                maxLength={1000}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button
                type="submit"
                className="w-full rounded-full py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(120deg, var(--glow-blue), var(--glow-purple))",
                }}
              >
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
