"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Sparkles,
  Users,
} from "lucide-react";
import { useRef, useState } from "react";
import { aboutAgency, sectionContainerClass } from "@/lib/site-config";

const easePremium = [0.22, 1, 0.36, 1] as const;

const PARTICLES = [
  { x: 18, y: 22 },
  { x: 78, y: 16 },
  { x: 44, y: 68 },
  { x: 88, y: 52 },
  { x: 12, y: 78 },
  { x: 58, y: 34 },
] as const;

const FLOAT_STYLES = [
  { top: "-3%", right: "0%", left: undefined as string | undefined },
  { top: "11%", right: "-2%", left: undefined },
  { top: "38%", left: "-4%", right: undefined },
  { bottom: "32%", right: "2%", top: undefined, left: undefined },
  { bottom: "-4%", left: "4%", top: undefined, right: undefined },
] as const;

function AboutBackdrop({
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
        className="pointer-events-none absolute -top-28 left-0 right-0 z-0 h-56 bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_7%,var(--background))] via-[color-mix(in_oklab,var(--accent)_2%,transparent)] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-0 right-0 z-0 h-48 bg-gradient-to-t from-[color-mix(in_oklab,var(--background)_88%,transparent)] via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.4] transition-[background] duration-700 ease-out dark:opacity-[0.5]"
        style={{
          background: `radial-gradient(900px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 58%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[12%] top-[8%] z-0 h-[min(64vw,480px)] w-[min(64vw,480px)] rounded-full bg-[color-mix(in_oklab,#7f0d25_14%,transparent)] blur-[120px]"
        animate={
          reduceMotion ? false : { scale: [1, 1.06, 1], opacity: [0.38, 0.54, 0.38] }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[8%] bottom-[14%] z-0 h-[min(58vw,420px)] w-[min(58vw,420px)] rounded-full bg-[color-mix(in_oklab,#701a75_12%,transparent)] blur-[112px]"
        animate={
          reduceMotion ? false : { scale: [1.05, 1, 1.05], opacity: [0.34, 0.48, 0.34] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.32] mix-blend-soft-light dark:opacity-[0.44]"
        style={{
          background:
            "radial-gradient(ellipse 64% 44% at 30% 36%, color-mix(in oklab, var(--accent) 8%, transparent), transparent), radial-gradient(ellipse 50% 46% at 70% 64%, color-mix(in oklab, #86198f 10%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 24s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.02] dark:opacity-[0.034]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          animation: reduceMotion ? "none" : "hero-noise 20s ease-in-out infinite",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 36%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 36%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 90% 76% at 48% 46%, black 8%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 76% at 48% 46%, black 8%, transparent 72%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.18, 0.32, 0.18] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_84%_74%_at_50%_48%,transparent_0%,var(--background)_78%)]"
      />
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`ab-${p.x}-${p.y}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[3px] w-[3px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion ? {} : { opacity: [0.06, 0.2, 0.06], y: [0, -8, 0] }
          }
          transition={{
            duration: 5 + i * 0.28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.08,
          }}
        />
      ))}
    </>
  );
}

export function AboutAgency() {
  const sectionRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-85px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 44, y: 46 });
  const [panelHover, setPanelHover] = useState(false);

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
      id="about"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <AboutBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

      <div ref={ref} className={`relative z-10 ${sectionContainerClass}`}>
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          {/* Left — editorial headline */}
          <div className="lg:col-span-5 xl:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, ease: easePremium }}
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]"
            >
              About the studio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.06, ease: easePremium }}
              className="mt-5 text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.06] lg:text-[2.65rem] lg:leading-[1.05]"
            >
              {aboutAgency.headlineLead}{" "}
              <span className="about-heading-accent inline">
                {aboutAgency.headlineAccent}
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.58, delay: 0.12, ease: easePremium }}
              className="mt-6 max-w-md text-base leading-[1.75] text-[color-mix(in_oklab,var(--muted)_94%,var(--foreground))] sm:text-lg sm:leading-relaxed"
            >
              {aboutAgency.subline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.18, ease: easePremium }}
              className="mt-8 flex flex-wrap gap-2 lg:hidden"
            >
              {aboutAgency.floatingBadges.map((text) => (
                <span
                  key={text}
                  className="rounded-full border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] backdrop-blur-md"
                >
                  {text}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.22, ease: easePremium }}
              className="mt-10"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                How we engage
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-2">
                {aboutAgency.workflowStages.map((stage, i) => (
                  <span key={stage} className="flex items-center">
                    {i > 0 && (
                      <span
                        aria-hidden
                        className="mx-2 hidden h-px w-6 bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--accent)_45%,transparent)] to-transparent sm:block"
                      />
                    )}
                    <span className="rounded-full border border-[color-mix(in_oklab,var(--accent)_28%,transparent)] bg-[color-mix(in_oklab,var(--accent)_8%,transparent)] px-3 py-1 text-xs font-medium text-[color-mix(in_oklab,var(--foreground)_88%,var(--muted))]">
                      {stage}
                    </span>
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.28, ease: easePremium }}
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-4"
            >
              {aboutAgency.highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.32 + i * 0.06,
                    duration: 0.5,
                    ease: easePremium,
                  }}
                  whileHover={{ y: -3, transition: { duration: 0.3 } }}
                  className="rounded-xl border border-[color-mix(in_oklab,var(--foreground)_9%,transparent)] bg-[color-mix(in_oklab,var(--surface)_38%,transparent)] p-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-md sm:p-4 dark:bg-[color-mix(in_oklab,var(--surface)_28%,transparent)]"
                >
                  <p className="font-mono text-lg font-semibold text-[var(--accent)] sm:text-xl">
                    {h.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium leading-snug text-[var(--muted)] sm:text-xs">
                    {h.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — layered studio panel */}
          <div className="relative lg:col-span-7 xl:col-span-7 lg:min-h-[min(560px,70vh)]">
            {aboutAgency.floatingBadges.map((text, i) => {
              const pos = FLOAT_STYLES[i];
              if (!pos) return null;
              return (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.35 + i * 0.07,
                    duration: 0.5,
                    ease: easePremium,
                  }}
                  className="pointer-events-none absolute z-20 hidden lg:block"
                  style={{
                    ...pos,
                  }}
                >
                  <motion.span
                    animate={
                      reduceMotion
                        ? {}
                        : {
                            y: [0, -5, 0],
                          }
                    }
                    transition={{
                      duration: 5.5 + i * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.15,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_oklab,var(--accent)_32%,transparent)] bg-[color-mix(in_oklab,var(--surface)_55%,transparent)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_82%,var(--muted))] shadow-[0_12px_40px_-16px_rgba(0,0,0,0.65),0_0_24px_-8px_var(--accent-soft)] backdrop-blur-xl"
                  >
                    <Sparkles className="h-3 w-3 text-[var(--accent)]" aria-hidden />
                    {text}
                  </motion.span>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.14, ease: easePremium }}
              onHoverStart={() => setPanelHover(true)}
              onHoverEnd={() => setPanelHover(false)}
              whileHover={{
                y: -6,
                transition: { duration: 0.38, ease: easePremium },
              }}
              className="group/panel relative z-10 mt-2 lg:mt-10 xl:mt-12"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[color-mix(in_oklab,var(--accent)_28%,transparent)] via-[color-mix(in_oklab,#86198f_10%,transparent)] to-transparent opacity-40 blur-xl transition-opacity duration-500 group-hover/panel:opacity-85"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_46%,transparent)] p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_28px_72px_-32px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 group-hover/panel:border-[color-mix(in_oklab,var(--accent)_38%,transparent)] group-hover/panel:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_36px_90px_-28px_var(--accent-soft)] sm:p-8 dark:bg-[color-mix(in_oklab,var(--surface)_34%,transparent)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.08] transition-opacity duration-500 group-hover/panel:opacity-[0.12]"
                  style={{
                    background:
                      "linear-gradient(168deg, rgba(255,255,255,0.16) 0%, transparent 52%)",
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--accent)] opacity-[0.06] blur-3xl transition-opacity group-hover/panel:opacity-[0.1]"
                />

                <div className="relative flex flex-wrap items-start justify-between gap-4 border-b border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Studio presentation
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm font-medium text-[var(--foreground)]">
                      <Users className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                      {aboutAgency.partnerLine}
                    </p>
                  </div>
                  <motion.div
                    animate={
                      panelHover && !reduceMotion
                        ? { rotate: -6, x: 2, y: -2 }
                        : { rotate: 0, x: 0, y: 0 }
                    }
                    transition={{ duration: 0.35, ease: easePremium }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] text-[var(--accent)]"
                  >
                    <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
                  </motion.div>
                </div>

                <div className="relative mt-6 space-y-5">
                  {aboutAgency.body.map((p, i) => (
                    <p
                      key={i}
                      className="text-[0.9375rem] leading-[1.8] text-[color-mix(in_oklab,var(--muted)_96%,var(--foreground))] sm:text-base sm:leading-[1.85]"
                    >
                      {p}
                    </p>
                  ))}
                </div>

                <div className="relative mt-8 flex flex-wrap gap-2">
                  {aboutAgency.capabilityPills.map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_oklab,var(--foreground)_9%,transparent)] bg-[color-mix(in_oklab,var(--background)_45%,transparent)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                        aria-hidden
                      />
                      {pill}
                    </span>
                  ))}
                </div>

                <motion.div
                  className="relative mt-8 overflow-hidden rounded-xl border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--background)_52%,transparent)]"
                  animate={
                    panelHover && !reduceMotion ? { scale: 1.01 } : { scale: 1 }
                  }
                  transition={{ duration: 0.35, ease: easePremium }}
                >
                  <div className="flex h-9 items-center gap-2 border-b border-[color-mix(in_oklab,var(--foreground)_7%,transparent)] bg-[color-mix(in_oklab,var(--surface)_50%,transparent)] px-3">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]/80" />
                    <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--border)]/80" />
                    <span className="ml-auto text-[9px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Design system · preview
                    </span>
                  </div>
                  <div className="grid gap-3 p-4 sm:grid-cols-2">
                    <div className="space-y-2 rounded-lg border border-[var(--border)]/70 bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] p-3">
                      <div className="h-1.5 w-1/3 rounded-full bg-[var(--accent)]/40" />
                      <div className="space-y-1.5 pt-1">
                        <div className="h-1 rounded bg-[var(--border)]" />
                        <div className="h-1 w-4/5 rounded bg-[var(--border)]/75" />
                        <div className="h-1 w-2/3 rounded bg-[var(--border)]/55" />
                      </div>
                    </div>
                    <div className="flex flex-col justify-between rounded-lg border border-[var(--border)]/70 bg-[color-mix(in_oklab,var(--surface)_35%,transparent)] p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent)]">
                          Sprint
                        </span>
                        <Globe2 className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden />
                      </div>
                      <div className="mt-3 flex gap-1">
                        {[0.35, 0.55, 0.4, 0.7, 0.45].map((op, j) => (
                          <div
                            key={j}
                            className="flex-1 rounded-sm bg-gradient-to-t from-[var(--accent)]/35 to-[var(--accent)]/8"
                            style={{ height: `${18 + j * 5}px`, opacity: op }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
