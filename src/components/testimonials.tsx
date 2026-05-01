"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Quote, Sparkles, Star } from "lucide-react";
import { Fragment, useRef, useState } from "react";
import {
  type Testimonial,
  type TestimonialAvatarTone,
  sectionContainerClass,
  testimonials,
  testimonialsFloatingTrustBadges,
  testimonialsTrustStrip,
} from "@/lib/site-config";

const easePremium = [0.22, 1, 0.36, 1] as const;

const AVATAR_GRADIENT: Record<
  TestimonialAvatarTone,
  string
> = {
  rose: "from-rose-500/45 via-pink-600/35 to-[color-mix(in_oklab,var(--accent)_25%,transparent)]",
  violet:
    "from-violet-500/40 via-fuchsia-600/32 to-[color-mix(in_oklab,#86198f_22%,transparent)]",
  amber:
    "from-amber-500/40 via-orange-600/30 to-[color-mix(in_oklab,var(--accent)_20%,transparent)]",
};

const PARTICLES = [
  { x: 16, y: 24 },
  { x: 84, y: 18 },
  { x: 38, y: 72 },
  { x: 72, y: 48 },
  { x: 52, y: 14 },
  { x: 8, y: 58 },
] as const;

const FLOAT_STYLES = [
  { top: "-2%", right: "2%" },
  { top: "14%", right: "-1%" },
  { top: "40%", left: "-3%" },
  { bottom: "38%", right: "6%" },
  { bottom: "6%", left: "2%" },
] as const;

function TestimonialsBackdrop({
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
        className="pointer-events-none absolute -top-24 left-0 right-0 z-0 h-52 bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_6%,var(--background))] via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 left-0 right-0 z-0 h-44 bg-gradient-to-t from-[color-mix(in_oklab,var(--background)_90%,transparent)] via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.38] transition-[background] duration-700 ease-out dark:opacity-[0.48]"
        style={{
          background: `radial-gradient(880px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 13%, transparent), transparent 56%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] top-[10%] z-0 h-[min(60vw,440px)] w-[min(60vw,440px)] rounded-full bg-[color-mix(in_oklab,#ff014f_10%,transparent)] blur-[118px]"
        animate={
          reduceMotion ? false : { scale: [1, 1.05, 1], opacity: [0.35, 0.5, 0.35] }
        }
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[8%] bottom-[20%] z-0 h-[min(56vw,400px)] w-[min(56vw,400px)] rounded-full bg-[color-mix(in_oklab,#701a75_13%,transparent)] blur-[108px]"
        animate={
          reduceMotion ? false : { scale: [1.04, 1, 1.04], opacity: [0.32, 0.46, 0.32] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.3] mix-blend-soft-light dark:opacity-[0.42]"
        style={{
          background:
            "radial-gradient(ellipse 62% 42% at 32% 34%, color-mix(in oklab, var(--accent) 7%, transparent), transparent), radial-gradient(ellipse 48% 44% at 68% 66%, color-mix(in oklab, #86198f 9%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 22s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.02] dark:opacity-[0.032]"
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
            "radial-gradient(ellipse 88% 74% at 50% 45%, black 8%, transparent 73%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 74% at 50% 45%, black 8%, transparent 73%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.17, 0.3, 0.17] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_82%_72%_at_50%_48%,transparent_0%,var(--background)_79%)]"
      />
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`ts-${p.x}-${p.y}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[3px] w-[3px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion ? {} : { opacity: [0.05, 0.18, 0.05], y: [0, -7, 0] }
          }
          transition={{
            duration: 4.6 + i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.09,
          }}
        />
      ))}
    </>
  );
}

function companyMonogram(company: string): string {
  const parts = company.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  }
  return company.slice(0, 2).toUpperCase();
}

function QuoteWithHighlight({
  quote,
  highlightPhrase,
}: {
  quote: string;
  highlightPhrase?: string;
}) {
  if (!highlightPhrase) {
    return <>{quote}</>;
  }
  const parts = quote.split(highlightPhrase);
  if (parts.length === 1) {
    return <>{quote}</>;
  }
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 ? (
            <span className="testimonial-quote-emphasis">{highlightPhrase}</span>
          ) : null}
        </Fragment>
      ))}
    </>
  );
}

function TestimonialCard({
  t,
  index,
  inView,
  reduceMotion,
}: {
  t: Testimonial;
  index: number;
  inView: boolean;
  reduceMotion: boolean;
}) {
  const staggerClass =
    index === 1 ? "lg:translate-y-10 xl:translate-y-12" : index === 2 ? "lg:-translate-y-2" : "";

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: 0.14 + index * 0.12,
        duration: 0.62,
        ease: easePremium,
      }}
      whileHover={{
        y: -8,
        scale: 1.015,
        transition: { duration: 0.38, ease: easePremium },
      }}
      className={`group/tcard relative ${staggerClass}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[color-mix(in_oklab,var(--accent)_26%,transparent)] via-[color-mix(in_oklab,#86198f_8%,transparent)] to-transparent opacity-35 blur-xl transition-opacity duration-500 group-hover/tcard:opacity-90"
      />
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_44%,transparent)] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_24px_64px_-32px_rgba(0,0,0,0.78)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 group-hover/tcard:border-[color-mix(in_oklab,var(--accent)_42%,transparent)] group-hover/tcard:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_32px_88px_-26px_var(--accent-soft)] sm:p-7 dark:bg-[color-mix(in_oklab,var(--surface)_32%,transparent)]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07] transition-opacity duration-500 group-hover/tcard:opacity-[0.11]"
          style={{
            background:
              "linear-gradient(165deg, rgba(255,255,255,0.14) 0%, transparent 52%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-10 h-36 w-36 rounded-full bg-[var(--accent)] opacity-[0.05] blur-3xl transition-opacity group-hover/tcard:opacity-[0.09]"
        />

        <div className="relative flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--accent)_28%,transparent)] bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] text-[var(--accent)]">
            <Quote className="h-5 w-5" strokeWidth={1.65} aria-hidden />
          </div>
          <motion.div
            className="flex gap-0.5 text-[var(--accent)]"
            animate={
              reduceMotion
                ? {}
                : {
                    opacity: [0.85, 1, 0.85],
                  }
            }
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.2,
            }}
          >
            {Array.from({ length: 5 }).map((_, j) => (
              <Star key={j} className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
            ))}
          </motion.div>
        </div>

        <p className="relative mt-4 inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-[color-mix(in_oklab,var(--accent)_9%,transparent)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
          {t.outcome}
        </p>

        <blockquote className="relative mt-5 flex-1">
          <p className="text-[1.0625rem] font-medium leading-[1.65] tracking-[-0.01em] text-[color-mix(in_oklab,var(--foreground)_94%,var(--muted))] sm:text-lg sm:leading-[1.7]">
            &ldquo;
            <QuoteWithHighlight
              quote={t.quote}
              highlightPhrase={t.highlightPhrase}
            />
            &rdquo;
          </p>
        </blockquote>

        <footer className="relative mt-8 flex items-center gap-4 border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pt-6">
          <div
            className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br font-mono text-sm font-bold text-white shadow-[0_0_28px_-6px_var(--accent-soft)] ring-2 ring-[color-mix(in_oklab,var(--accent)_35%,transparent)] ${AVATAR_GRADIENT[t.avatarTone]}`}
          >
            <span className="relative z-10 drop-shadow-sm">{t.initials}</span>
            <span
              aria-hidden
              className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/25 to-transparent"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--foreground)] sm:text-base">
              {t.author}
            </p>
            <p className="mt-0.5 text-xs text-[var(--muted)] sm:text-sm">
              {t.role}
              <span className="text-[var(--border)]"> · </span>
              {t.company}
            </p>
          </div>
          <div
            className="hidden shrink-0 rounded-xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--background)_50%,transparent)] px-2.5 py-2 text-center sm:block"
            title={t.company}
          >
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
              {companyMonogram(t.company)}
            </span>
            <span className="mt-0.5 block max-w-[4.5rem] truncate text-[9px] font-medium uppercase tracking-wider text-[color-mix(in_oklab,var(--muted)_85%,transparent)]">
              Partner
            </span>
          </div>
        </footer>
      </div>
    </motion.article>
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  function handlePointerMove(e: React.MouseEvent<HTMLElement>) {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <TestimonialsBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

      <div ref={ref} className={`relative z-10 ${sectionContainerClass}`}>
        <div className="relative mb-14 sm:mb-16 lg:mb-20">
          {testimonialsFloatingTrustBadges.map((text, i) => {
            const pos = FLOAT_STYLES[i];
            if (!pos) return null;
            return (
              <motion.div
                key={text}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{
                  delay: 0.2 + i * 0.06,
                  duration: 0.5,
                  ease: easePremium,
                }}
                className="pointer-events-none absolute z-20 hidden xl:block"
                style={pos}
              >
                <motion.span
                  animate={
                    reduceMotion ? {} : { y: [0, -4, 0] }
                  }
                  transition={{
                    duration: 5 + i * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.12,
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_oklab,var(--accent)_30%,transparent)] bg-[color-mix(in_oklab,var(--surface)_52%,transparent)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_80%,var(--muted))] shadow-[0_10px_36px_-14px_rgba(0,0,0,0.65),0_0_22px_-8px_var(--accent-soft)] backdrop-blur-xl"
                >
                  <Sparkles className="h-3 w-3 text-[var(--accent)]" aria-hidden />
                  {text}
                </motion.span>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easePremium }}
            className="max-w-3xl xl:max-w-4xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
              Testimonials
            </p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.06] lg:text-[2.65rem]">
              Trusted by{" "}
              <span className="testimonials-heading-accent inline">
                product leaders
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[color-mix(in_oklab,var(--muted)_94%,var(--foreground))] sm:text-lg">
              Real partnerships, measurable outcomes—what leaders say after
              shipping strategy, design, and craft with Onnesha. References
              available for qualified engagements.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.12, ease: easePremium }}
            className="mt-8 flex flex-wrap gap-2 xl:hidden"
          >
            {testimonialsFloatingTrustBadges.map((text) => (
              <span
                key={text}
                className="rounded-full border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--surface)_42%,transparent)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] backdrop-blur-md"
              >
                {text}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.18, ease: easePremium }}
            className="mt-10 flex flex-wrap gap-3 sm:gap-4"
          >
            {testimonialsTrustStrip.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[color-mix(in_oklab,var(--foreground)_9%,transparent)] bg-[color-mix(in_oklab,var(--surface)_38%,transparent)] px-4 py-3 backdrop-blur-md dark:bg-[color-mix(in_oklab,var(--surface)_28%,transparent)]"
              >
                <p className="font-mono text-xl font-semibold text-[var(--accent)] sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--muted)] sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:items-start md:gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.id}
              t={t}
              index={i}
              inView={inView}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
