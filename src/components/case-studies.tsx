"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  type CaseStudyPreview,
  caseStudies,
  sectionContainerClass,
  siteConfig,
} from "@/lib/site-config";

const easePremium = [0.22, 1, 0.36, 1] as const;

const PARTICLES = [
  { x: 12, y: 25 },
  { x: 28, y: 55 },
  { x: 72, y: 18 },
  { x: 86, y: 48 },
  { x: 18, y: 78 },
  { x: 52, y: 88 },
  { x: 64, y: 38 },
  { x: 44, y: 12 },
] as const;

function Magnetic({
  strength = 0.32,
  className,
  children,
}: {
  strength?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 28, mass: 0.9 });
  const springY = useSpring(y, { stiffness: 220, damping: 28, mass: 0.9 });

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CaseStudiesBackdrop({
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
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.48] transition-[background] duration-700 ease-out dark:opacity-[0.58]"
        style={{
          background: `radial-gradient(1000px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 58%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[18%] top-[8%] z-0 h-[min(75vw,560px)] w-[min(75vw,560px)] rounded-full bg-[color-mix(in_oklab,#7f0d25_18%,transparent)] blur-[130px]"
        animate={
          reduceMotion
            ? false
            : { scale: [1, 1.05, 1], opacity: [0.5, 0.68, 0.5] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] bottom-[12%] z-0 h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-[color-mix(in_oklab,#4c1d95_16%,transparent)] blur-[120px]"
        animate={
          reduceMotion
            ? false
            : { scale: [1.04, 1, 1.04], opacity: [0.42, 0.58, 0.42] }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[20%] bottom-[0%] z-0 h-[min(50vw,400px)] w-[min(50vw,400px)] rounded-full bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] blur-[100px]"
        animate={
          reduceMotion
            ? false
            : { scale: [1, 1.08, 1], opacity: [0.38, 0.55, 0.38] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.35] mix-blend-soft-light dark:opacity-[0.48]"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 25% 30%, color-mix(in oklab, var(--accent) 10%, transparent), transparent), radial-gradient(ellipse 55% 50% at 75% 70%, color-mix(in oklab, #5b21b6 12%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 24s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.022] dark:opacity-[0.038]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          animation: reduceMotion ? "none" : "hero-noise 22s ease-in-out infinite",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 42%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 42%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 88% 72% at 50% 48%, black 8%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 72% at 50% 48%, black 8%, transparent 70%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.24, 0.42, 0.24] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_78%_68%_at_50%_50%,transparent_0%,var(--background)_78%)]"
      />
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`cs-${p.x}-${p.y}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[3px] w-[3px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion
              ? {}
              : {
                  opacity: [0.05, 0.2, 0.05],
                  y: [0, -8, 0],
                }
          }
          transition={{
            duration: 4.5 + (i % 3) * 0.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.12,
          }}
        />
      ))}
    </>
  );
}

function CasePreview({
  variant,
  isHovered,
}: {
  variant: CaseStudyPreview;
  isHovered: boolean;
}) {
  if (variant === "mobile") {
    return (
      <div className="relative flex h-[140px] items-center justify-center overflow-hidden rounded-xl bg-[color-mix(in_oklab,var(--background)_55%,transparent)] sm:h-[160px]">
        <motion.div
          animate={isHovered ? { scale: 1.06, y: -4 } : { scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easePremium }}
          className="relative w-[46%] max-w-[120px] overflow-hidden rounded-[1.25rem] border border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-[var(--surface)] p-2 shadow-lg"
        >
          <div className="mb-2 flex justify-center gap-1">
            <span className="h-0.5 w-0.5 rounded-full bg-[var(--muted)]" />
            <span className="h-0.5 w-0.5 rounded-full bg-[var(--muted)]" />
          </div>
          <div className="space-y-1.5 rounded-lg bg-[color-mix(in_oklab,var(--background)_80%,transparent)] p-2">
            <div className="h-1 w-[66%] rounded-full bg-[var(--border)]" />
            <div className="h-12 rounded-md bg-gradient-to-b from-[var(--accent)]/25 to-transparent" />
            <div className="flex gap-1">
              <div className="h-5 flex-1 rounded bg-[var(--accent)]/30" />
              <div className="h-5 flex-1 rounded bg-[var(--border)]/70" />
            </div>
          </div>
        </motion.div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-60"
        />
      </div>
    );
  }

  if (variant === "analytics") {
    return (
      <div className="relative h-[140px] overflow-hidden rounded-xl bg-[color-mix(in_oklab,var(--background)_55%,transparent)] sm:h-[160px]">
        <motion.svg
          viewBox="0 0 200 100"
          className="absolute inset-0 h-full w-full text-[var(--accent)]"
          aria-hidden
        >
          <motion.path
            d="M 0 78 Q 40 72 55 58 T 100 42 T 145 28 T 200 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeOpacity="0.45"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.92 }}
            transition={{ duration: isHovered ? 0.6 : 1.2, ease: easePremium }}
          />
        </motion.svg>
        <div className="absolute bottom-3 left-3 right-3 flex gap-2">
          {[0.45, 0.72, 0.55, 0.9, 0.65].map((op, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-md bg-gradient-to-t from-[var(--accent)]/30 to-transparent"
              animate={{
                height: isHovered ? [40, 48, 44][i % 3] : 36,
                opacity: op,
              }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              style={{ minHeight: 24 }}
            />
          ))}
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-50"
        />
      </div>
    );
  }

  /* dashboard */
  return (
    <div className="relative h-[140px] overflow-hidden rounded-xl bg-[color-mix(in_oklab,var(--background)_55%,transparent)] sm:h-[160px]">
      <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
        <div className="h-2 w-16 rounded-full bg-[var(--border)]" />
        <div className="h-5 w-12 rounded-full bg-[var(--accent)]/20 ring-1 ring-[var(--accent)]/30" />
      </div>
      <motion.div
        className="absolute bottom-4 left-3 right-3 flex gap-1.5"
        animate={isHovered ? { y: -2 } : { y: 0 }}
        transition={{ duration: 0.35, ease: easePremium }}
      >
        {[52, 36, 64, 44, 58, 32].map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-md bg-gradient-to-t from-[var(--accent)]/28 to-[var(--accent)]/5"
            animate={{
              height: isHovered ? h + 8 : h,
              scaleY: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.35, delay: i * 0.03, ease: easePremium }}
            style={{ minHeight: 8, transformOrigin: "bottom" }}
          />
        ))}
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-55"
      />
    </div>
  );
}

export function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-90px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 45, y: 35 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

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
      id="case-studies"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <CaseStudiesBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

      <div ref={ref} className={`relative z-10 ${sectionContainerClass}`}>
        <div className="mb-16 flex flex-col gap-10 lg:mb-20 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: easePremium }}
            className="max-w-3xl"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05, ease: easePremium }}
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]"
            >
              Case studies
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1, ease: easePremium }}
              className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.08] lg:text-[2.75rem]"
            >
              Stories{" "}
              <span className="case-studies-heading-accent inline">
                built to ship and scale.
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.58, delay: 0.18, ease: easePremium }}
              className="mt-6 max-w-[42rem] text-base leading-[1.8] text-[color-mix(in_oklab,var(--muted)_92%,var(--foreground))] sm:text-lg"
            >
              Outcomes we own end-to-end—discovery, UX, UI systems, and launch
              polish—documented so your stakeholders see the narrative, not just
              the deliverables.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.22, ease: easePremium }}
            className="shrink-0 lg:pb-1"
          >
            <Magnetic className="inline-flex">
              <Link
                href="#contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-fg)] shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_38%,transparent),0_14px_44px_-14px_var(--accent-soft)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:px-7 hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_52%,transparent),0_20px_56px_-10px_var(--accent-soft)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_50%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                <span className="relative z-10">{siteConfig.secondaryCta}</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/28 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-7 xl:grid-cols-3">
          {caseStudies.map((study, i) => {
            const isHovered = hoveredId === study.id;
            const featured = i === 1;
            return (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.12 + i * 0.1,
                  duration: 0.6,
                  ease: easePremium,
                }}
                onHoverStart={() => setHoveredId(study.id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.38, ease: easePremium },
                }}
                className={`group/card relative flex min-h-0 flex-col ${featured ? "md:-mt-1 xl:-mt-2" : ""}`}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[color-mix(in_oklab,var(--accent)_35%,transparent)] via-[color-mix(in_oklab,#5b21b6_18%,transparent)] to-[color-mix(in_oklab,var(--accent)_8%,transparent)] opacity-35 blur-xl transition-opacity duration-500 group-hover/card:opacity-90"
                />
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_46%,transparent)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_28px_64px_-36px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 group-hover/card:border-[color-mix(in_oklab,var(--accent)_45%,transparent)] group-hover/card:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_32px_80px_-28px_var(--accent-soft)] dark:bg-[color-mix(in_oklab,var(--surface)_36%,transparent)] ${
                    featured
                      ? "ring-1 ring-[color-mix(in_oklab,var(--accent)_28%,transparent)]"
                      : ""
                  }`}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.07] transition-opacity duration-500 group-hover/card:opacity-[0.12]"
                    style={{
                      background:
                        "linear-gradient(168deg, rgba(255,255,255,0.14) 0%, transparent 45%)",
                    }}
                  />

                  <div className="relative p-4 pb-0 sm:p-5 sm:pb-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)] ring-1 ring-[var(--accent)]/25">
                        {study.status}
                      </span>
                      <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--muted)]">
                        {study.timeline}
                      </span>
                      <span className="rounded-full border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-[color-mix(in_oklab,var(--accent)_6%,transparent)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--foreground)]">
                        {study.industry}
                      </span>
                    </div>
                    <CasePreview
                      variant={study.preview}
                      isHovered={isHovered}
                    />
                  </div>

                  <div className="relative flex flex-1 flex-col p-4 pt-5 sm:p-5 sm:pt-6">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <motion.div
                        animate={
                          isHovered ? { rotate: -8, scale: 1.08 } : { rotate: 0, scale: 1 }
                        }
                        transition={{ duration: 0.35, ease: easePremium }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--background)_40%,transparent)] text-[var(--accent)]"
                      >
                        <TrendingUp className="h-4 w-4" strokeWidth={1.75} />
                      </motion.div>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[var(--foreground)] sm:text-xl">
                      {study.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[var(--accent)]">
                      {study.role}
                    </p>

                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[color-mix(in_oklab,var(--accent)_30%,transparent)] bg-[color-mix(in_oklab,var(--accent)_8%,transparent)] px-2.5 py-1 text-xs font-semibold text-[var(--foreground)]">
                      <span className="text-[var(--accent)]">↗</span>
                      {study.metricHighlight}
                    </div>

                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[color-mix(in_oklab,var(--muted)_95%,var(--foreground))]">
                      {study.summary}
                    </p>

                    <p className="mt-4 text-sm font-medium text-[var(--foreground)]">
                      {study.outcome}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[color-mix(in_oklab,var(--border)_80%,transparent)] pt-3">
                      {study.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-[var(--surface-2)] px-2 py-0.5 text-[10px] font-medium text-[var(--muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
