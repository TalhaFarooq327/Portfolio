import { SiGmail, SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import emailjs from "@emailjs/browser";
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
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(CONTACTS.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    setLoading(true);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      toast.success("Message sent! I'll get back to you soon 🚀");
      setForm({ name: "", email: "", message: "" });
      setSent(true);
    } catch {
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setLoading(false);
    }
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
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                      {c.label}
                    </span>
                    <span className="block truncate text-sm">{c.value}</span>
                  </span>
                  {c.label === "Email" && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-glass-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
                    >
                      {copied ? (
                        <Check size={13} className="text-emerald-500" />
                      ) : (
                        <Copy size={13} />
                      )}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  )}
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            {sent ? (
              /* ── Success State ─────────────────────────────────────── */
              <div className="glass flex flex-col items-center justify-center gap-5 rounded-[2rem] p-10 text-center min-h-[22rem]">
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white"
                  style={{
                    background: "linear-gradient(135deg, var(--glow-blue), var(--glow-purple))",
                  }}
                >
                  ✓
                </span>
                <div>
                  <p className="text-lg font-semibold">Message sent!</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Thanks for reaching out — I'll get back to you soon.
                  </p>
                </div>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 rounded-full border border-glass-border px-6 py-2 text-sm transition-colors hover:bg-secondary/40"
                >
                  Send another message
                </button>
              </div>
            ) : (
              /* ── Contact Form ──────────────────────────────────────── */
              <form onSubmit={submit} className="glass space-y-4 rounded-[2rem] p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className={field}
                    placeholder="Your name"
                    aria-label="Your name"
                    maxLength={100}
                    disabled={loading}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    className={field}
                    placeholder="Email address"
                    aria-label="Email address"
                    type="email"
                    maxLength={255}
                    disabled={loading}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <textarea
                  className={`${field} min-h-40 resize-none`}
                  placeholder="Tell me about your project…"
                  aria-label="Message"
                  maxLength={1000}
                  disabled={loading}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full py-3 text-sm font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background: "linear-gradient(120deg, var(--glow-blue), var(--glow-purple))",
                  }}
                >
                  {loading ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
