"use client";

import {
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { siteConfig } from "@/lib/site-config";

const FLOAT_TAG_LAYOUT = [
  "left-0 top-[2%] z-30 max-[480px]:hidden",
  "right-0 top-[8%] z-30",
  "-left-1 top-[38%] z-30 max-md:hidden",
  "right-2 top-[42%] z-30 max-sm:hidden",
  "left-[4%] bottom-[26%] z-30 max-sm:hidden",
  "-right-1 bottom-[14%] z-30",
] as const;

const TRUST_AVATARS = [
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/men/75.jpg",
  "https://randomuser.me/api/portraits/women/12.jpg",
] as const;

const easePremium = [0.22, 1, 0.36, 1] as const;

const staggerParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: easePremium },
  },
};

function Magnetic({
  strength = 0.35,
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

function HeroBackground({
  spotlight,
  reduceMotion,
}: {
  spotlight: { x: number; y: number };
  reduceMotion: boolean;
}) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.42] dark:opacity-[0.52]"
        style={{
          background: `radial-gradient(780px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 58%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[20%] top-[10%] h-[min(55vw,420px)] w-[min(55vw,420px)] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[100px]"
        animate={
          reduceMotion
            ? false
            : { scale: [1, 1.08, 1], opacity: [0.038, 0.072, 0.038] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[15%] bottom-[5%] h-[min(50vw,380px)] w-[min(50vw,380px)] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[90px]"
        animate={
          reduceMotion
            ? false
            : { scale: [1.06, 1, 1.06], opacity: [0.032, 0.065, 0.032] }
        }
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.028] dark:opacity-[0.045]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          animation: reduceMotion ? "none" : "hero-noise 18s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,transparent_0%,var(--background)_68%)]"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-100"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 55%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 55%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 72% 62% at 50% 42%, black 16%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 62% at 50% 42%, black 16%, transparent 72%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.34, 0.52, 0.34] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}

function HeroVisual({
  parallaxY,
  reduceMotion,
}: {
  parallaxY: MotionValue<number>;
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      style={{ y: parallaxY }}
      className="relative mx-auto min-h-[420px] w-full max-w-[520px] sm:max-w-[560px] lg:mx-0 lg:min-h-[460px] lg:max-w-[600px] xl:ml-auto xl:mr-0 xl:max-w-[640px] 2xl:max-w-[680px] 2xl:translate-x-1"
    >
      {siteConfig.heroFloatingTags.map((label, i) => (
        <motion.span
          key={label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 + i * 0.06, duration: 0.5, ease: easePremium }}
          className={`absolute ${FLOAT_TAG_LAYOUT[i] ?? "hidden"} inline-flex rounded-full border border-[color-mix(in_oklab,var(--accent)_32%,transparent)] bg-[color-mix(in_oklab,var(--surface)_75%,transparent)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground)] shadow-[0_0_24px_-8px_var(--accent-soft)] backdrop-blur-md sm:px-3 sm:text-[11px]`}
        >
          {label}
        </motion.span>
      ))}

      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent)]/15"
        animate={reduceMotion ? false : { rotate: 360 }}
        transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[95%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[color-mix(in_oklab,var(--accent)_12%,transparent)]"
        animate={reduceMotion ? false : { rotate: -360 }}
        transition={{ duration: 68, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25, ease: easePremium }}
        whileHover={{ scale: 1.01 }}
        className="absolute -left-2 top-[22%] z-20 hidden w-[92px] overflow-hidden rounded-[1.35rem] border border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-[color-mix(in_oklab,var(--surface)_80%,transparent)] p-2 shadow-xl backdrop-blur-xl sm:block dark:bg-[color-mix(in_oklab,var(--surface)_55%,transparent)]"
      >
        <div className="mb-2 flex justify-center gap-1">
          <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
          <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
        </div>
        <div className="space-y-1.5 rounded-lg bg-[color-mix(in_oklab,var(--background)_70%,transparent)] p-2">
          <div className="h-1.5 w-[72%] rounded-full bg-[var(--border)]" />
          <div className="h-16 rounded-md bg-gradient-to-b from-[var(--accent)]/20 to-transparent" />
          <div className="flex gap-1">
            <div className="h-6 flex-1 rounded bg-[var(--accent)]/25" />
            <div className="h-6 flex-1 rounded bg-[var(--border)]/80" />
          </div>
        </div>
        <p className="mt-2 text-center text-[9px] font-medium text-[var(--muted)]">
          Mobile
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: easePremium }}
        className="relative z-10 mx-auto mt-8 overflow-hidden rounded-[1.75rem] border border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-[color-mix(in_oklab,var(--surface)_82%,transparent)] p-5 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.75),0_0_0_1px_color-mix(in_oklab,var(--accent)_18%,transparent),0_0_64px_-20px_var(--accent-soft)] backdrop-blur-xl sm:mt-10 sm:p-6 dark:bg-[color-mix(in_oklab,var(--surface)_55%,transparent)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
              SaaS platform
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
              Client analytics hub
            </p>
          </div>
          <span className="rounded-full bg-[var(--accent)]/15 px-3 py-1 text-[11px] font-semibold text-[var(--accent)] ring-1 ring-[var(--accent)]/25">
            Live
          </span>
        </div>
        <div className="mt-5 flex gap-2">
          {[
            { h: 52, a: 0.95 },
            { h: 36, a: 0.55 },
            { h: 64, a: 1 },
            { h: 44, a: 0.7 },
            { h: 28, a: 0.4 },
          ].map((bar, i) => (
            <motion.div
              key={i}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: bar.h, opacity: bar.a }}
              transition={{ delay: 0.55 + i * 0.06, duration: 0.5, ease: easePremium }}
              className="flex-1 rounded-md bg-gradient-to-t from-[var(--accent)]/25 to-[var(--accent)]/5"
              style={{ minHeight: 4 }}
            />
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            { label: "Retention", value: "92%" },
            { label: "Latency", value: "118ms" },
            { label: "NPS", value: "74" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_65%,transparent)] px-2.5 py-2"
            >
              <p className="text-[10px] text-[var(--muted)]">{m.label}</p>
              <p className="text-sm font-semibold text-[var(--foreground)]">{m.value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16, y: -8 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.45, duration: 0.65, ease: easePremium }}
        whileHover={{ scale: 1.03, y: -2 }}
        className="absolute -right-1 top-[14%] z-20 hidden w-[152px] rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--surface)_70%,transparent)] p-3 shadow-lg backdrop-blur-xl sm:block dark:bg-[color-mix(in_oklab,var(--surface)_50%,transparent)]"
      >
        <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
          Design system
        </p>
        <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">54 components</p>
        <div className="mt-2 flex gap-1">
          {[1, 2, 3, 4].map((d) => (
            <div
              key={d}
              className="h-1 flex-1 rounded-full bg-[var(--accent)]/35"
              style={{ opacity: 0.35 + d * 0.15 }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.55, duration: 0.65, ease: easePremium }}
        whileHover={{ scale: 1.03, y: 2 }}
        className="absolute -left-2 bottom-[16%] z-20 hidden w-[158px] rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--surface)_70%,transparent)] p-3 shadow-lg backdrop-blur-xl sm:block dark:bg-[color-mix(in_oklab,var(--surface)_50%,transparent)]"
      >
        <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
          Dev handoff
        </p>
        <div className="mt-2 flex gap-2">
          <span className="h-6 w-6 rounded-lg bg-[var(--accent)] shadow-[0_0_16px_var(--accent-soft)]" />
          <span className="h-6 w-6 rounded-lg bg-[var(--surface-2)] ring-1 ring-[var(--border)]" />
          <span className="h-6 w-6 rounded-lg bg-[var(--foreground)]/15" />
        </div>
        <p className="mt-2 text-[10px] text-[var(--muted)]">Figma · Storybook</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.6, ease: easePremium }}
        className="absolute -bottom-2 left-[14%] z-20"
      >
        <motion.div
          animate={reduceMotion ? false : { y: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          whileHover={reduceMotion ? undefined : { scale: 1.04 }}
          className="rounded-2xl border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] px-3 py-2 shadow-[0_0_28px_-8px_var(--accent-soft)] backdrop-blur-md"
        >
          <p className="text-[11px] font-semibold text-[var(--accent)]">Sprint 04</p>
          <p className="text-[10px] text-[var(--muted)]">Design → QA → release</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 52, y: 38 });
  const reduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const visualParallax = useTransform(scrollYProgress, [0, 1], [0, 72]);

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
      ref={sectionRef}
      id="work"
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden"
    >
      <HeroBackground spotlight={spotlight} reduceMotion={reduceMotion} />

      <div className="relative mx-auto flex min-h-[min(92vh,880px)] w-full max-w-[1700px] flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[min(88vh,820px)] lg:py-24 xl:px-[120px] 2xl:px-[150px]">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:items-center lg:gap-14 xl:gap-20 2xl:gap-24">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            animate="show"
            className="flex max-w-xl flex-col lg:max-w-none lg:pr-6 xl:pr-10 2xl:pr-16"
          >
            <motion.p
              variants={staggerItem}
              className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)] sm:text-xs"
            >
              {siteConfig.heroEyebrow}
            </motion.p>

            <motion.h1
              variants={staggerItem}
              className="text-[2rem] font-semibold leading-[1.12] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.1] lg:text-[2.75rem] xl:text-5xl xl:leading-[1.08] 2xl:text-[3.25rem] 2xl:leading-[1.06]"
            >
              {siteConfig.heroHeadlineBefore}
              <span className="hero-accent-text relative inline">
                {siteConfig.heroHeadlineAccent}
              </span>
              {siteConfig.heroHeadlineAfter}
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mt-7 max-w-[36rem] text-base leading-[1.7] text-[var(--muted)] sm:text-[1.0625rem] sm:leading-[1.75] 2xl:mt-8 2xl:max-w-[42rem] 2xl:text-[1.125rem] 2xl:leading-[1.72]"
            >
              {siteConfig.heroSub}
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {TRUST_AVATARS.map((src, i) => (
                    <div
                      key={src}
                      className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-[var(--background)]"
                      style={{ zIndex: TRUST_AVATARS.length - i }}
                    >
                      <Image
                        src={src}
                        alt=""
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-[var(--accent)]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden />
                    ))}
                  </div>
                  <p className="mt-1 text-sm font-medium leading-snug text-[var(--foreground)]">
                    {siteConfig.heroTrustLine}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-5 flex flex-wrap gap-2"
            >
              {siteConfig.heroCredibilityPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[var(--border)] bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] px-3 py-1 text-[11px] font-medium text-[var(--muted)] backdrop-blur-sm"
                >
                  {pill}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {siteConfig.heroAgencyStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.5 + i * 0.06,
                    duration: 0.45,
                    ease: easePremium,
                  }}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  className="rounded-xl border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-[color-mix(in_oklab,var(--surface)_60%,transparent)] px-3 py-3 text-center shadow-sm backdrop-blur-md sm:px-4 dark:bg-[color-mix(in_oklab,var(--surface)_45%,transparent)]"
                >
                  <p className="text-lg font-semibold tabular-nums text-[var(--accent)] sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[var(--muted)] sm:text-[11px]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-wrap gap-3 sm:gap-4"
            >
              <Magnetic className="inline-flex">
                <Link
                  href="#projects"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-[var(--accent-fg)] shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_38%,transparent),0_14px_44px_-14px_var(--accent-soft)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_52%,transparent),0_20px_56px_-10px_var(--accent-soft)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_50%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                >
                  <span className="relative z-10">{siteConfig.primaryCta}</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                  />
                </Link>
              </Magnetic>
              <Magnetic strength={0.28} className="inline-flex">
                <Link
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--foreground)_14%,transparent)] bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] px-7 py-3.5 text-sm font-semibold text-[var(--foreground)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--accent)_48%,transparent)] hover:bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] hover:shadow-[0_0_40px_-10px_var(--accent-soft)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_45%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                >
                  <Sparkles className="h-4 w-4 text-[var(--muted)] transition-all duration-300 group-hover:rotate-12 group-hover:text-[var(--accent)]" />
                  {siteConfig.secondaryCta}
                </Link>
              </Magnetic>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--muted)]"
            >
              <Link
                href={siteConfig.dribbbleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative font-medium"
              >
                Dribbble
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </Link>
              <span className="text-[var(--border)]" aria-hidden>
                ·
              </span>
              <Link
                href={siteConfig.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative font-medium"
              >
                Behance
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="relative flex min-h-[420px] items-center justify-center lg:min-h-[500px] xl:min-h-[560px] xl:justify-end">
            <div className="relative w-full xl:max-w-none">
              <HeroVisual parallaxY={visualParallax} reduceMotion={reduceMotion} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
