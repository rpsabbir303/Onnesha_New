"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  Shield,
  Sparkles,
} from "lucide-react";
import { useRef, useState } from "react";
import {
  contactSection,
  sectionContainerClass,
  siteConfig,
} from "@/lib/site-config";

const easePremium = [0.22, 1, 0.36, 1] as const;

const PARTICLES = [
  { x: 14, y: 26 },
  { x: 86, y: 18 },
  { x: 40, y: 74 },
  { x: 70, y: 50 },
  { x: 8, y: 62 },
  { x: 56, y: 12 },
] as const;

const LEFT_FLOAT_STYLES = [
  { top: "6%", right: "-2%" },
  { top: "38%", left: "-4%" },
  { bottom: "28%", right: "4%" },
] as const;

const inputBase =
  "peer w-full rounded-xl border border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-[color-mix(in_oklab,var(--background)_55%,transparent)] px-4 text-[var(--foreground)] outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-transparent focus:border-[color-mix(in_oklab,var(--accent)_48%,transparent)] focus:bg-[color-mix(in_oklab,var(--background)_70%,transparent)] focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_16%,transparent),0_0_32px_-10px_var(--accent-soft)] hover:border-[color-mix(in_oklab,var(--foreground)_18%,transparent)]";

const labelBase =
  "pointer-events-none absolute left-4 text-[var(--muted)] transition-all duration-300 ease-out peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:text-[var(--accent)] peer-focus:tracking-wider peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-[color-mix(in_oklab,var(--muted)_90%,var(--foreground))]";

function ContactBackdrop({
  spotlight,
  reduceMotion,
}: {
  spotlight: { x: number; y: number };
  reduceMotion: boolean;
}) {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 left-0 right-0 z-0 h-56 bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_8%,var(--background))] via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-8 left-0 right-0 z-0 h-40 bg-gradient-to-t from-[var(--background)] via-[color-mix(in_oklab,var(--background)_88%,transparent)] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.42] transition-[background] duration-700 ease-out dark:opacity-[0.52]"
        style={{
          background: `radial-gradient(920px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 15%, transparent), transparent 56%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] top-[12%] z-0 h-[min(58vw,420px)] w-[min(58vw,420px)] rounded-full bg-[color-mix(in_oklab,#ff014f_12%,transparent)] blur-[118px]"
        animate={
          reduceMotion ? false : { scale: [1, 1.05, 1], opacity: [0.36, 0.52, 0.36] }
        }
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[6%] bottom-[22%] z-0 h-[min(54vw,400px)] w-[min(54vw,400px)] rounded-full bg-[color-mix(in_oklab,#701a75_13%,transparent)] blur-[104px]"
        animate={
          reduceMotion ? false : { scale: [1.04, 1, 1.04], opacity: [0.32, 0.46, 0.32] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.32] mix-blend-soft-light dark:opacity-[0.44]"
        style={{
          background:
            "radial-gradient(ellipse 62% 42% at 28% 36%, color-mix(in oklab, var(--accent) 8%, transparent), transparent), radial-gradient(ellipse 48% 44% at 72% 64%, color-mix(in oklab, #86198f 10%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 22s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.02] dark:opacity-[0.034]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          animation: reduceMotion ? "none" : "hero-noise 19s ease-in-out infinite",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 34%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 34%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 88% 74% at 50% 46%, black 8%, transparent 74%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 74% at 50% 46%, black 8%, transparent 74%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.17, 0.3, 0.17] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_84%_74%_at_50%_50%,transparent_0%,var(--background)_80%)]"
      />
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`ct-${p.x}-${p.y}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[3px] w-[3px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion ? {} : { opacity: [0.05, 0.18, 0.05], y: [0, -7, 0] }
          }
          transition={{
            duration: 4.7 + i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.07,
          }}
        />
      ))}
    </>
  );
}

function MagneticSubmit({
  children,
  disabled,
}: {
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 28 });
  const springY = useSpring(y, { stiffness: 280, damping: 28 });

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = btnRef.current;
    if (!el || disabled) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * 0.14);
    y.set((e.clientY - cy) * 0.14);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={btnRef}
      type="submit"
      disabled={disabled}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className="group/cta relative mt-8 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-[var(--accent)] py-4 text-sm font-semibold text-[var(--accent-fg)] shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_40%,transparent),0_14px_48px_-14px_var(--accent-soft),0_0_40px_-20px_var(--accent-soft)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_55%,transparent),0_22px_56px_-12px_var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_50%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:opacity-60 sm:w-auto sm:min-w-[220px] sm:px-10"
    >
      {!reduceMotion ? (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,255,255,0.22),transparent_65%)] opacity-60"
          animate={{ opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
      <span className="relative z-10">{children}</span>
      <motion.span
        className="relative z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-[color-mix(in_oklab,var(--accent-fg)_18%,transparent)]"
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
      >
        <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
      </motion.span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-[120%]"
      />
    </motion.button>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 46, y: 48 });
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  function handlePointerMove(e: React.MouseEvent<HTMLElement>) {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setStatus("error");
      return;
    }
    const subject = encodeURIComponent(
      `Onnesha — New project inquiry from ${name}`,
    );
    const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden pb-24 pt-24 sm:pb-28 sm:pt-28 lg:pb-32 lg:pt-32"
    >
      <ContactBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

      <div ref={ref} className={`relative z-10 ${sectionContainerClass}`}>
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
          <div className="relative lg:col-span-5 xl:col-span-5">
            {contactSection.floatingBadges.map((text, i) => {
              const pos = LEFT_FLOAT_STYLES[i];
              if (!pos) return null;
              return (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.25 + i * 0.08,
                    duration: 0.5,
                    ease: easePremium,
                  }}
                  className="pointer-events-none absolute z-20 hidden xl:block"
                  style={pos}
                >
                  <motion.span
                    animate={reduceMotion ? {} : { y: [0, -4, 0] }}
                    transition={{
                      duration: 5 + i * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.12,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_oklab,var(--accent)_32%,transparent)] bg-[color-mix(in_oklab,var(--surface)_52%,transparent)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_82%,var(--muted))] shadow-[0_10px_36px_-14px_rgba(0,0,0,0.6),0_0_22px_-8px_var(--accent-soft)] backdrop-blur-xl"
                  >
                    <Sparkles className="h-3 w-3 text-[var(--accent)]" aria-hidden />
                    {text}
                  </motion.span>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.62, ease: easePremium }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
                {contactSection.eyebrow}
              </p>
              <h2 className="mt-4 text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.06] lg:text-[2.65rem]">
                {contactSection.headlineLead}
                <span className="contact-heading-accent inline">
                  {contactSection.headlineAccent}
                </span>
              </h2>
              <p className="mt-6 max-w-lg text-base leading-[1.8] text-[color-mix(in_oklab,var(--muted)_94%,var(--foreground))] sm:text-lg">
                {contactSection.subline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1, ease: easePremium }}
              className="mt-6 flex flex-wrap gap-2 xl:hidden"
            >
              {contactSection.floatingBadges.map((text) => (
                <span
                  key={text}
                  className="rounded-full border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] backdrop-blur-md"
                >
                  {text}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.14, ease: easePremium }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
                <span
                  className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]"
                  aria-hidden
                />
                {contactSection.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden />
                {contactSection.responseBadge}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.18, ease: easePremium }}
              className="mt-8 grid grid-cols-3 gap-3 sm:gap-4"
            >
              {contactSection.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.22 + i * 0.06,
                    duration: 0.5,
                    ease: easePremium,
                  }}
                  whileHover={{ y: -3, transition: { duration: 0.28 } }}
                  className="rounded-xl border border-[color-mix(in_oklab,var(--foreground)_9%,transparent)] bg-[color-mix(in_oklab,var(--surface)_38%,transparent)] p-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-md sm:p-4 dark:bg-[color-mix(in_oklab,var(--surface)_26%,transparent)]"
                >
                  <p className="font-mono text-lg font-semibold text-[var(--accent)] sm:text-xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium leading-snug text-[var(--muted)] sm:text-xs">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.24, ease: easePremium }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {contactSection.collaborationPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_oklab,var(--foreground)_9%,transparent)] bg-[color-mix(in_oklab,var(--background)_40%,transparent)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                    aria-hidden
                  />
                  {pill}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3, ease: easePremium }}
              className="mt-10 flex flex-wrap gap-2 border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pt-8"
            >
              {contactSection.microTrust.map((line) => (
                <span
                  key={line}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--surface)_30%,transparent)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--muted)] backdrop-blur-sm"
                >
                  <Shield className="h-3 w-3 text-[var(--accent)]/80" aria-hidden />
                  {line}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.34, ease: easePremium }}
              className="mt-8 flex items-center gap-2 text-sm text-[var(--muted)]"
            >
              <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden />
              <span className="text-[var(--foreground)]">Direct:</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-[var(--accent)] transition-colors hover:underline"
              >
                {siteConfig.email}
              </a>
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease: easePremium }}
            className="relative lg:col-span-7 xl:col-span-7"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[color-mix(in_oklab,var(--accent)_22%,transparent)] via-[color-mix(in_oklab,#86198f_8%,transparent)] to-transparent opacity-35 blur-2xl"
            />
            <form
              onSubmit={handleSubmit}
              className="group/form relative overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_44%,transparent)] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_28px_72px_-36px_rgba(0,0,0,0.78)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 focus-within:border-[color-mix(in_oklab,var(--accent)_28%,transparent)] focus-within:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_32px_80px_-28px_var(--accent-soft)] sm:p-8 lg:p-9 dark:bg-[color-mix(in_oklab,var(--surface)_32%,transparent)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.07] transition-opacity duration-500 group-focus-within/form:opacity-[0.1]"
                style={{
                  background:
                    "linear-gradient(165deg, rgba(255,255,255,0.14) 0%, transparent 52%)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[var(--accent)] opacity-[0.06] blur-3xl"
              />

              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Project inquiry
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[color-mix(in_oklab,var(--muted)_95%,var(--foreground))]">
                  Share context—we&apos;ll follow up with clarity on scope,
                  timeline, and how we embed with your team.
                </p>
              </div>

              <div className="relative mt-8 space-y-5">
                <div className="group/field relative">
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder=" "
                    className={`${inputBase} h-14 pt-5 pb-2`}
                  />
                  <label
                    htmlFor="contact-name"
                    className={`${labelBase} top-4 text-sm`}
                  >
                    Name
                  </label>
                </div>
                <div className="group/field relative">
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder=" "
                    className={`${inputBase} h-14 pt-5 pb-2`}
                  />
                  <label
                    htmlFor="contact-email"
                    className={`${labelBase} top-4 text-sm`}
                  >
                    Work email
                  </label>
                </div>
                <div className="group/field relative">
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder=" "
                    className={`${inputBase} resize-y pt-7 pb-3`}
                  />
                  <label
                    htmlFor="contact-message"
                    className={`${labelBase} top-5 text-sm`}
                  >
                    Project details
                  </label>
                </div>
              </div>

              {status === "error" && (
                <p className="relative mt-4 text-sm text-red-400" role="alert">
                  Please complete all fields so we can respond with precision.
                </p>
              )}
              {status === "sent" && (
                <p className="relative mt-4 text-sm text-[color-mix(in_oklab,var(--accent)_88%,var(--foreground))]">
                  Opening your email client…
                </p>
              )}

              <div className="relative mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <MagneticSubmit>Send message</MagneticSubmit>
                <p className="mt-4 max-w-xs text-[10px] leading-relaxed text-[var(--muted)] sm:mt-0 sm:text-xs">
                  By sending, you agree we may store your message only to reply—no
                  spam, no lists.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
