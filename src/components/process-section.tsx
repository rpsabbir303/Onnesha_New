"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronRight, Compass, Layers3, Rocket } from "lucide-react";
import { Fragment, useRef, useState } from "react";
import {
  type ProcessIcon,
  processSteps,
  sectionContainerClass,
} from "@/lib/site-config";

const easePremium = [0.22, 1, 0.36, 1] as const;

const ICONS: Record<ProcessIcon, typeof Compass> = {
  discover: Compass,
  design: Layers3,
  ship: Rocket,
};

const PARTICLES = [
  { x: 14, y: 28 },
  { x: 82, y: 20 },
  { x: 32, y: 72 },
  { x: 68, y: 58 },
  { x: 50, y: 12 },
] as const;

function ProcessBackdrop({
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
        className="pointer-events-none absolute -top-24 left-0 right-0 z-0 h-48 bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_8%,var(--background))] via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.44] transition-[background] duration-700 ease-out dark:opacity-[0.54]"
        style={{
          background: `radial-gradient(920px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 15%, transparent), transparent 57%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[14%] top-[12%] z-0 h-[min(68vw,500px)] w-[min(68vw,500px)] rounded-full bg-[color-mix(in_oklab,#7f0d25_16%,transparent)] blur-[125px]"
        animate={
          reduceMotion ? false : { scale: [1, 1.05, 1], opacity: [0.42, 0.58, 0.42] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] bottom-[18%] z-0 h-[min(62vw,460px)] w-[min(62vw,460px)] rounded-full bg-[color-mix(in_oklab,#701a75_14%,transparent)] blur-[118px]"
        animate={
          reduceMotion ? false : { scale: [1.06, 1, 1.06], opacity: [0.36, 0.52, 0.36] }
        }
        transition={{ duration: 21, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.34] mix-blend-soft-light dark:opacity-[0.46]"
        style={{
          background:
            "radial-gradient(ellipse 68% 46% at 28% 32%, color-mix(in oklab, var(--accent) 9%, transparent), transparent), radial-gradient(ellipse 52% 48% at 72% 68%, color-mix(in oklab, #86198f 11%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 23s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.022] dark:opacity-[0.036]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          animation: reduceMotion ? "none" : "hero-noise 21s ease-in-out infinite",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 38%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 38%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 88% 74% at 50% 48%, black 7%, transparent 71%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 74% at 50% 48%, black 7%, transparent 71%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.2, 0.36, 0.2] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_82%_72%_at_50%_50%,transparent_0%,var(--background)_77%)]"
      />
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`pr-${p.x}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[3px] w-[3px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion ? {} : { opacity: [0.05, 0.18, 0.05], y: [0, -7, 0] }
          }
          transition={{
            duration: 4.8 + i * 0.35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
        />
      ))}
    </>
  );
}

function FlowConnectorH({
  index,
  inView,
  reduceMotion,
}: {
  index: number;
  inView: boolean;
  reduceMotion: boolean;
}) {
  return (
    <div
      className="relative hidden w-10 shrink-0 self-center md:flex lg:w-14"
      aria-hidden
    >
      <div className="relative flex h-12 w-full items-center justify-center">
        <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--border)_90%,transparent)]">
          <motion.div
            className="h-full w-full origin-left bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{
              delay: 0.45 + index * 0.18,
              duration: 0.65,
              ease: easePremium,
            }}
          />
        </div>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{
            delay: 0.65 + index * 0.18,
            duration: 0.4,
            ease: easePremium,
          }}
          className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-[color-mix(in_oklab,var(--surface)_70%,transparent)] text-[var(--accent)] shadow-[0_0_24px_-6px_var(--accent-soft)] backdrop-blur-md"
        >
          <motion.div
            animate={
              reduceMotion ? {} : { x: [0, 3, 0], opacity: [0.85, 1, 0.85] }
            }
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.2,
            }}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function FlowConnectorV({ index, inView }: { index: number; inView: boolean }) {
  return (
    <div className="flex justify-center py-2 md:hidden" aria-hidden>
      <div className="relative h-14 w-px overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--border)_85%,transparent)]">
        <motion.div
          className="absolute inset-x-0 top-0 w-full origin-top bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent"
          style={{ height: "100%" }}
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{
            delay: 0.4 + index * 0.15,
            duration: 0.55,
            ease: easePremium,
          }}
        />
      </div>
    </div>
  );
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-85px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 48, y: 42 });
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
      id="process"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <ProcessBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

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
            How we work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: easePremium }}
            className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.08] lg:text-[2.75rem]"
          >
            A process built for{" "}
            <span className="process-heading-accent inline">
              clarity & momentum
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.58, delay: 0.16, ease: easePremium }}
            className="mt-6 max-w-[42rem] text-base leading-[1.8] text-[color-mix(in_oklab,var(--muted)_94%,var(--foreground))] sm:text-lg"
          >
            Transparent phases, sharp artifacts, and zero mystery—your team
            always sees the path from insight to launch, with velocity you can
            plan around.
          </motion.p>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-stretch md:justify-center lg:gap-1">
          {processSteps.map((step, i) => {
            const Icon = ICONS[step.icon];
            const isHovered = hoveredId === step.id;
            return (
              <Fragment key={step.id}>
                {i > 0 && (
                  <>
                    <FlowConnectorV index={i - 1} inView={inView} />
                    <FlowConnectorH
                      index={i - 1}
                      inView={inView}
                      reduceMotion={reduceMotion}
                    />
                  </>
                )}
                <motion.article
                  initial={{ opacity: 0, y: 32 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.12 + i * 0.11,
                    duration: 0.58,
                    ease: easePremium,
                  }}
                  onHoverStart={() => setHoveredId(step.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.34, ease: easePremium },
                  }}
                  className="group/step relative flex-1 md:min-w-0"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[color-mix(in_oklab,var(--accent)_30%,transparent)] via-[color-mix(in_oklab,#86198f_12%,transparent)] to-transparent opacity-35 blur-xl transition-opacity duration-500 group-hover/step:opacity-90"
                  />
                  <div
                    className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_44%,transparent)] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_26px_64px_-34px_rgba(0,0,0,0.78)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 group-hover/step:border-[color-mix(in_oklab,var(--accent)_40%,transparent)] group-hover/step:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_32px_80px_-26px_var(--accent-soft)] dark:bg-[color-mix(in_oklab,var(--surface)_36%,transparent)] sm:p-7"
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-[0.07] transition-opacity duration-500 group-hover/step:opacity-[0.12]"
                      style={{
                        background:
                          "linear-gradient(165deg, rgba(255,255,255,0.14) 0%, transparent 50%)",
                      }}
                    />

                    <div className="relative flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <motion.div
                          animate={
                            isHovered
                              ? { scale: 1.08, rotate: [0, -4, 4, 0] }
                              : { scale: 1, rotate: 0 }
                          }
                          transition={{ duration: 0.45, ease: easePremium }}
                          className="flex h-12 w-12 items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--background)_40%,transparent)] text-[var(--accent)] shadow-[0_0_28px_-8px_var(--accent-soft)]"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.6} />
                        </motion.div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-semibold text-[var(--accent)]">
                              {step.step}
                            </span>
                            <motion.span
                              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                              animate={
                                reduceMotion
                                  ? {}
                                  : {
                                      scale: [1, 1.35, 1],
                                      opacity: [0.7, 1, 0.7],
                                    }
                              }
                              transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: i * 0.25,
                              }}
                            />
                          </div>
                          <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight text-[var(--foreground)] sm:text-xl">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="relative mt-4 flex flex-wrap gap-2">
                      {step.badges.map((b) => (
                        <span
                          key={b}
                          className="rounded-full border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--background)_35%,transparent)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]"
                        >
                          {b}
                        </span>
                      ))}
                    </div>

                    <p className="relative mt-4 flex-1 text-sm leading-relaxed text-[color-mix(in_oklab,var(--muted)_96%,var(--foreground))] sm:text-[0.9375rem] sm:leading-relaxed">
                      {step.description}
                    </p>

                    <motion.div
                      className="relative mt-6 h-14 overflow-hidden rounded-xl border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--background)_50%,transparent)]"
                      animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
                      transition={{ duration: 0.35, ease: easePremium }}
                    >
                      {step.icon === "discover" && (
                        <div className="flex h-full items-center gap-2 p-3">
                          <div className="h-8 w-8 shrink-0 rounded-lg bg-[var(--accent)]/15 ring-1 ring-[var(--accent)]/25" />
                          <div className="flex flex-1 flex-col gap-1">
                            <div className="h-1 w-[55%] rounded-full bg-[var(--border)]" />
                            <div className="h-1 w-[85%] rounded-full bg-[var(--border)]/70" />
                          </div>
                        </div>
                      )}
                      {step.icon === "design" && (
                        <div className="grid h-full grid-cols-3 gap-1.5 p-2.5">
                          {[1, 2, 3].map((n) => (
                            <div
                              key={n}
                              className="rounded-md border border-[var(--border)]/80 bg-[color-mix(in_oklab,var(--surface)_50%,transparent)]"
                            >
                              <div className="m-1 h-1 rounded bg-[var(--accent)]/30" />
                              <div className="mx-1 mb-1 mt-1 space-y-0.5">
                                <div className="h-0.5 rounded bg-[var(--border)]" />
                                <div className="h-0.5 w-2/3 rounded bg-[var(--border)]/70" />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {step.icon === "ship" && (
                        <div className="flex h-full items-center justify-between gap-2 px-3">
                          <div className="flex gap-1">
                            {[0.4, 0.65, 0.5, 0.8].map((op, j) => (
                              <div
                                key={j}
                                className="w-2 rounded-sm bg-gradient-to-t from-[var(--accent)]/40 to-[var(--accent)]/10"
                                style={{
                                  height: `${24 + j * 6}px`,
                                  opacity: op,
                                }}
                              />
                            ))}
                          </div>
                          <div className="rounded-md border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-[var(--accent)]">
                            Live
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.article>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
