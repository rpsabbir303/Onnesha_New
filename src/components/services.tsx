"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Layers,
  Layout,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useRef, useState } from "react";
import { sectionContainerClass, services } from "@/lib/site-config";

const icons = [Layout, Layers, Sparkles, Monitor, Smartphone, Palette];

const easePremium = [0.22, 1, 0.36, 1] as const;

const PARTICLES = [
  { x: 8, y: 18 },
  { x: 22, y: 42 },
  { x: 78, y: 12 },
  { x: 88, y: 35 },
  { x: 15, y: 72 },
  { x: 45, y: 88 },
  { x: 62, y: 58 },
  { x: 92, y: 78 },
  { x: 35, y: 28 },
  { x: 55, y: 22 },
] as const;

function ServicesBackdrop({
  spotlight,
  reduceMotion,
}: {
  spotlight: { x: number; y: number };
  reduceMotion: boolean;
}) {
  return (
    <>
      {/* Bridge from hero — soft accent wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 left-0 right-0 z-0 h-56 bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_12%,var(--background))] via-[color-mix(in_oklab,var(--accent)_4%,var(--background))] to-transparent"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.5] transition-[background] duration-700 ease-out dark:opacity-[0.62]"
        style={{
          background: `radial-gradient(900px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 18%, transparent), transparent 55%)`,
        }}
      />

      {/* Deep crimson wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[15%] top-[15%] z-0 h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-[color-mix(in_oklab,#7f0d25_22%,transparent)] blur-[120px]"
      />
      {/* Purple ambient */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[12%] top-[35%] z-0 h-[min(65vw,480px)] w-[min(65vw,480px)] rounded-full bg-[color-mix(in_oklab,#4c1d95_18%,transparent)] blur-[110px]"
        animate={
          reduceMotion
            ? false
            : { scale: [1, 1.06, 1], opacity: [0.45, 0.62, 0.45] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Pink accent orb */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[25%] bottom-[5%] z-0 h-[min(55vw,380px)] w-[min(55vw,380px)] rounded-full bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] blur-[100px]"
        animate={
          reduceMotion
            ? false
            : { scale: [1.04, 1, 1.04], opacity: [0.4, 0.58, 0.4] }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Slow mesh layer */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.35] mix-blend-soft-light dark:opacity-[0.5]"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 30% 20%, color-mix(in oklab, var(--accent) 12%, transparent), transparent), radial-gradient(ellipse 60% 40% at 70% 80%, color-mix(in oklab, #5b21b6 14%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 22s ease-in-out infinite",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          animation: reduceMotion ? "none" : "hero-noise 20s ease-in-out infinite",
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 45%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 45%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 85% 70% at 50% 45%, black 10%, transparent 68%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 70% at 50% 45%, black 10%, transparent 68%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.28, 0.48, 0.28] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_50%,transparent_0%,var(--background)_75%)]"
      />

      {PARTICLES.map((p, i) => (
        <motion.span
          key={`${p.x}-${p.y}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[3px] w-[3px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion
              ? {}
              : {
                  opacity: [0.06, 0.22, 0.06],
                  y: [0, -10, 0],
                  scale: [1, 1.2, 1],
                }
          }
          transition={{
            duration: 5 + (i % 4) * 0.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}
    </>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 48, y: 42 });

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
      id="services"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden pb-24 pt-10 sm:pb-28 sm:pt-12"
    >
      <ServicesBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

      <div ref={ref} className={`relative z-10 ${sectionContainerClass}`}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: easePremium }}
          className="mb-16 max-w-4xl sm:mb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.05, ease: easePremium }}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]"
          >
            Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: easePremium }}
            className="mt-4 text-[2rem] font-semibold leading-[1.12] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.1] lg:text-5xl lg:leading-[1.08]"
          >
            Capabilities built for{" "}
            <span className="services-heading-accent relative inline">
              modern digital products.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18, ease: easePremium }}
            className="mt-6 max-w-2xl text-lg leading-[1.75] text-[var(--muted)] sm:text-xl"
          >
            End-to-end clarity—from discovery and UX to build and launch—for
            teams who expect strategic rigor, refined craft, and engineering
            that holds up in production.
          </motion.p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.15 + i * 0.08,
                  duration: 0.58,
                  ease: easePremium,
                }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.35, ease: easePremium },
                }}
                className="group relative"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[color-mix(in_oklab,var(--accent)_38%,transparent)] via-[color-mix(in_oklab,#5b21b6_22%,transparent)] to-[color-mix(in_oklab,var(--accent)_12%,transparent)] opacity-40 blur-xl transition-opacity duration-500 group-hover:opacity-90"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    boxShadow:
                      "inset 0 0 0 1px color-mix(in oklab, var(--accent) 35%, transparent), 0 0 60px -12px color-mix(in oklab, var(--accent) 25%, transparent)",
                  }}
                />
                <div className="relative flex h-full flex-col rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_48%,transparent)] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_24px_56px_-32px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-[border-color,box-shadow,background] duration-500 group-hover:border-[color-mix(in_oklab,var(--accent)_42%,transparent)] group-hover:bg-[color-mix(in_oklab,var(--surface)_58%,transparent)] group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_28px_72px_-24px_var(--accent-soft)] dark:bg-[color-mix(in_oklab,var(--surface)_34%,transparent)] dark:group-hover:bg-[color-mix(in_oklab,var(--surface)_42%,transparent)] sm:p-7">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-[0.08] transition-opacity duration-500 group-hover:opacity-[0.14]"
                    style={{
                      background:
                        "linear-gradient(165deg, rgba(255,255,255,0.12) 0%, transparent 42%, transparent 100%)",
                    }}
                  />
                  <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--background)_45%,transparent)] text-[var(--accent)] shadow-[0_0_24px_-8px_var(--accent-soft)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[color-mix(in_oklab,var(--accent)_35%,transparent)] group-hover:shadow-[0_0_32px_-4px_var(--accent-soft)]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="relative text-lg font-semibold tracking-tight text-[var(--foreground)] sm:text-xl">
                    {s.title}
                  </h3>
                  <p className="relative mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)] sm:text-[0.9375rem] sm:leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
