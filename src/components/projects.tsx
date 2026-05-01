"use client";

import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  type ProjectPreview,
  projects,
  sectionContainerClass,
  siteConfig,
} from "@/lib/site-config";

const easePremium = [0.22, 1, 0.36, 1] as const;

const PARTICLES = [
  { x: 10, y: 30 },
  { x: 88, y: 22 },
  { x: 24, y: 70 },
  { x: 76, y: 62 },
  { x: 48, y: 14 },
  { x: 52, y: 85 },
] as const;

function Magnetic({
  strength = 0.28,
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

function ProjectsBackdrop({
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
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.45] transition-[background] duration-700 ease-out dark:opacity-[0.55]"
        style={{
          background: `radial-gradient(960px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 56%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[12%] top-[5%] z-0 h-[min(72vw,540px)] w-[min(72vw,540px)] rounded-full bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] blur-[128px]"
        animate={
          reduceMotion ? false : { scale: [1, 1.06, 1], opacity: [0.4, 0.58, 0.4] }
        }
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[15%] bottom-[8%] z-0 h-[min(65vw,480px)] w-[min(65vw,480px)] rounded-full bg-[color-mix(in_oklab,#4c1d95_14%,transparent)] blur-[115px]"
        animate={
          reduceMotion ? false : { scale: [1.05, 1, 1.05], opacity: [0.38, 0.52, 0.38] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.32] mix-blend-soft-light dark:opacity-[0.44]"
        style={{
          background:
            "radial-gradient(ellipse 65% 48% at 30% 25%, color-mix(in oklab, var(--accent) 8%, transparent), transparent), radial-gradient(ellipse 50% 45% at 70% 75%, color-mix(in oklab, #5b21b6 10%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 26s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.02] dark:opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          animation: reduceMotion ? "none" : "hero-noise 24s ease-in-out infinite",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 40%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 40%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 90% 75% at 50% 45%, black 6%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 75% at 50% 45%, black 6%, transparent 72%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.22, 0.38, 0.22] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_0%,var(--background)_76%)]"
      />
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`pj-${p.x}-${p.y}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[3px] w-[3px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion
              ? {}
              : { opacity: [0.06, 0.18, 0.06], y: [0, -6, 0] }
          }
          transition={{
            duration: 5 + (i % 2),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.14,
          }}
        />
      ))}
    </>
  );
}

function ProjectPreviewVisual({
  variant,
  isHovered,
}: {
  variant: ProjectPreview;
  isHovered: boolean;
}) {
  if (variant === "collaboration") {
    return (
      <div className="relative h-[168px] overflow-hidden rounded-xl bg-[color-mix(in_oklab,var(--background)_60%,transparent)] sm:h-[188px]">
        <motion.div
          animate={isHovered ? { scale: 1.04 } : { scale: 1 }}
          transition={{ duration: 0.5, ease: easePremium }}
          className="absolute inset-2 flex gap-2"
        >
          <div className="w-[28%] space-y-1.5 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--surface)_50%,transparent)] p-2">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-1.5 rounded bg-[var(--border)]"
                style={{ width: `${68 + n * 4}%` }}
              />
            ))}
          </div>
          <div className="flex-1 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] p-3">
            <div className="mb-2 h-1.5 w-1/3 rounded-full bg-[var(--accent)]/35" />
            <div className="space-y-1.5">
              <div className="h-1 w-full rounded-full bg-[var(--border)]" />
              <div className="h-1 w-[92%] rounded-full bg-[var(--border)]" />
              <div className="h-1 w-[78%] rounded-full bg-[var(--border)]" />
            </div>
            <div className="mt-3 flex gap-2">
              <div className="h-8 flex-1 rounded-md bg-[var(--accent)]/15 ring-1 ring-[var(--accent)]/20" />
              <div className="h-8 w-14 rounded-md bg-[var(--surface-2)]" />
            </div>
          </div>
        </motion.div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-55"
        />
      </div>
    );
  }

  if (variant === "growth") {
    return (
      <div className="relative h-[168px] overflow-hidden rounded-xl bg-[color-mix(in_oklab,var(--background)_60%,transparent)] sm:h-[188px]">
        <div className="absolute left-3 right-3 top-3 flex gap-2">
          {["MRR", "Exp.", "Conv."].map((label, i) => (
            <div
              key={label}
              className="flex-1 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--surface)_45%,transparent)] px-2 py-1.5"
            >
              <p className="text-[9px] font-medium uppercase tracking-wider text-[var(--muted)]">
                {label}
              </p>
              <p className="text-xs font-semibold text-[var(--foreground)]">
                {["+12%", "24", "3.2%"][i]}
              </p>
            </div>
          ))}
        </div>
        <motion.div
          animate={isHovered ? { y: -2 } : { y: 0 }}
          transition={{ duration: 0.4, ease: easePremium }}
          className="absolute bottom-3 left-3 right-3 top-[52px]"
        >
          <svg viewBox="0 0 200 80" className="h-full w-full text-[var(--accent)]" aria-hidden>
            <defs>
              <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.15" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 0 58 Q 35 52 55 38 T 100 28 T 155 18 L 200 12"
              fill="none"
              stroke="url(#pg)"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isHovered ? 1 : 0.88 }}
              transition={{ duration: isHovered ? 0.55 : 0.9, ease: easePremium }}
            />
          </svg>
          <div className="absolute bottom-0 left-0 right-0 flex gap-1">
            {[40, 56, 48, 64, 44, 52].map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-[var(--accent)]/25 to-transparent"
                animate={{ height: isHovered ? h + 6 : h }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: easePremium }}
                style={{ minHeight: 20 }}
              />
            ))}
          </div>
        </motion.div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-50"
        />
      </div>
    );
  }

  /* workspace — CRM */
  return (
    <div className="relative h-[168px] overflow-hidden rounded-xl bg-[color-mix(in_oklab,var(--background)_60%,transparent)] sm:h-[188px]">
      <motion.div
        animate={isHovered ? { scale: 1.03 } : { scale: 1 }}
        transition={{ duration: 0.5, ease: easePremium }}
        className="absolute inset-2 flex gap-2"
      >
        <div className="w-[22%] rounded-lg border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--surface)_45%,transparent)] p-1.5">
          <div className="mb-2 h-4 rounded bg-[var(--accent)]/20" />
          {[1, 2, 3].map((n) => (
            <div key={n} className="mb-1 h-2 rounded bg-[var(--border)]/80" />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex gap-1.5">
            {["Lead", "Deal", "Qtr"].map((t) => (
              <div
                key={t}
                className="rounded-md border border-[color-mix(in_oklab,var(--foreground)_6%,transparent)] bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] px-2 py-0.5 text-[8px] font-semibold text-[var(--muted)]"
              >
                {t}
              </div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-1">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="rounded-md border border-[color-mix(in_oklab,var(--foreground)_6%,transparent)] bg-[color-mix(in_oklab,var(--surface)_35%,transparent)] p-1"
              >
                <div className="h-1 w-[66%] rounded bg-[var(--border)]" />
                <div className="mt-1 h-6 rounded bg-gradient-to-br from-[var(--accent)]/15 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-55"
      />
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });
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
      id="projects"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <ProjectsBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

      <div ref={ref} className={`relative z-10 ${sectionContainerClass}`}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: easePremium }}
          className="mb-16 max-w-4xl sm:mb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05, ease: easePremium }}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]"
          >
            Selected launches
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: easePremium }}
            className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.08] lg:text-[2.75rem]"
          >
            Digital products{" "}
            <span className="projects-heading-accent inline">
              we&apos;ve shipped
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.58, delay: 0.16, ease: easePremium }}
            className="mt-6 max-w-[44rem] text-base leading-[1.8] text-[color-mix(in_oklab,var(--muted)_94%,var(--foreground))] sm:text-lg"
          >
            A curated selection of digital platforms, SaaS experiences, and
            modern interfaces crafted for ambitious brands.
          </motion.p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
          {projects.map((project, i) => {
            const isHovered = hoveredId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.1 + i * 0.09,
                  duration: 0.58,
                  ease: easePremium,
                }}
                onHoverStart={() => setHoveredId(project.id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.36, ease: easePremium },
                }}
                className="group/card relative"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[color-mix(in_oklab,var(--accent)_32%,transparent)] via-[color-mix(in_oklab,#5b21b6_15%,transparent)] to-transparent opacity-30 blur-xl transition-opacity duration-500 group-hover/card:opacity-85"
                />
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.4, ease: easePremium }}
                  className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_44%,transparent)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_28px_70px_-36px_rgba(0,0,0,0.82)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 group-hover/card:border-[color-mix(in_oklab,var(--accent)_42%,transparent)] group-hover/card:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_36px_88px_-28px_var(--accent-soft)] dark:bg-[color-mix(in_oklab,var(--surface)_34%,transparent)]"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.06] transition-opacity duration-500 group-hover/card:opacity-[0.11]"
                    style={{
                      background:
                        "linear-gradient(168deg, rgba(255,255,255,0.15) 0%, transparent 48%)",
                    }}
                  />

                  <div className="relative p-4 pb-0 sm:p-5 sm:pb-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      {project.live && (
                        <span className="rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)] ring-1 ring-[var(--accent)]/25">
                          {project.status}
                        </span>
                      )}
                      <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--muted)]">
                        {project.timeline}
                      </span>
                      <span className="rounded-full border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-[color-mix(in_oklab,var(--accent)_6%,transparent)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--foreground)]">
                        {project.category}
                      </span>
                    </div>
                    <ProjectPreviewVisual
                      variant={project.preview}
                      isHovered={isHovered}
                    />
                  </div>

                  <div className="relative flex flex-1 flex-col p-4 pt-5 sm:p-5 sm:pt-6">
                    <h3 className="text-xl font-semibold leading-snug tracking-tight text-[var(--foreground)]">
                      {project.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                      <span className="font-medium text-[var(--accent)]">
                        {project.industry}
                      </span>
                      <span className="text-[var(--border)]">·</span>
                      <span className="text-[var(--muted)]">{project.clientType}</span>
                    </div>

                    <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg border border-[color-mix(in_oklab,var(--accent)_28%,transparent)] bg-[color-mix(in_oklab,var(--accent)_8%,transparent)] px-2.5 py-1 text-xs font-semibold text-[var(--foreground)]">
                      <span className="text-[var(--accent)]">●</span>
                      {project.metric}
                    </div>

                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[color-mix(in_oklab,var(--muted)_96%,var(--foreground))]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--background)_35%,transparent)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-4 border-t border-[color-mix(in_oklab,var(--border)_75%,transparent)] pt-4">
                      <Magnetic className="inline-flex" strength={0.22}>
                        <Link
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link relative inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]"
                        >
                          <span className="relative">
                            View live
                            <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[var(--accent)] shadow-[0_0_12px_var(--accent-soft)] transition-all duration-300 group-hover/link:w-full" />
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </Link>
                      </Magnetic>
                      <Magnetic className="inline-flex" strength={0.2}>
                        <Link
                          href={siteConfig.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/code relative inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors duration-300 hover:text-[var(--foreground)]"
                        >
                          <span className="relative">
                            Code
                            <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[color-mix(in_oklab,var(--accent)_70%,var(--foreground))] transition-all duration-300 group-hover/code:w-full" />
                          </span>
                          <Code2 className="h-3.5 w-3.5 transition-transform duration-300 group-hover/code:translate-x-0.5" />
                        </Link>
                      </Magnetic>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
