"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  type DesignShot,
  type DesignShotPreview,
  designShots,
  sectionContainerClass,
  siteConfig,
} from "@/lib/site-config";

const easePremium = [0.22, 1, 0.36, 1] as const;

const PARTICLES = [
  { x: 12, y: 20 },
  { x: 88, y: 14 },
  { x: 42, y: 68 },
  { x: 76, y: 44 },
  { x: 54, y: 10 },
  { x: 22, y: 82 },
] as const;

type SourceFilter = "all" | "dribbble" | "behance";

const GRID_SPAN: Record<
  string,
  string
> = {
  d1: "lg:col-span-7",
  d2: "lg:col-span-5 lg:translate-y-10",
  d3: "lg:col-span-5 lg:-translate-y-4",
  d4: "lg:col-span-7 lg:translate-y-6",
  d5: "lg:col-span-6",
  d6: "lg:col-span-6 lg:-translate-y-8",
};

function DesignFeedBackdrop({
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
        className="pointer-events-none absolute -top-28 left-0 right-0 z-0 h-56 bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_7%,var(--background))] via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-0 right-0 z-0 h-48 bg-gradient-to-t from-[color-mix(in_oklab,var(--background)_92%,transparent)] via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.4] transition-[background] duration-700 ease-out dark:opacity-[0.5]"
        style={{
          background: `radial-gradient(900px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 55%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[12%] top-[8%] z-0 h-[min(62vw,460px)] w-[min(62vw,460px)] rounded-full bg-[color-mix(in_oklab,#ff014f_11%,transparent)] blur-[122px]"
        animate={
          reduceMotion ? false : { scale: [1, 1.06, 1], opacity: [0.34, 0.52, 0.34] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[6%] bottom-[16%] z-0 h-[min(58vw,420px)] w-[min(58vw,420px)] rounded-full bg-[color-mix(in_oklab,#6b21a8_14%,transparent)] blur-[110px]"
        animate={
          reduceMotion ? false : { scale: [1.05, 1, 1.05], opacity: [0.3, 0.46, 0.3] }
        }
        transition={{ duration: 21, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[20%] top-[40%] z-0 h-[min(40vw,280px)] w-[min(40vw,280px)] rounded-full bg-[color-mix(in_oklab,#701a75_10%,transparent)] blur-[96px]"
        animate={
          reduceMotion ? false : { x: [0, 12, 0], y: [0, -8, 0], opacity: [0.25, 0.38, 0.25] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.31] mix-blend-soft-light dark:opacity-[0.43]"
        style={{
          background:
            "radial-gradient(ellipse 64% 44% at 30% 32%, color-mix(in oklab, var(--accent) 8%, transparent), transparent), radial-gradient(ellipse 50% 46% at 70% 68%, color-mix(in oklab, #86198f 10%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 23s ease-in-out infinite",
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
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 34%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 34%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 90% 76% at 50% 44%, black 7%, transparent 74%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 76% at 50% 44%, black 7%, transparent 74%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.16, 0.3, 0.16] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_84%_74%_at_50%_48%,transparent_0%,var(--background)_80%)]"
      />
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`df-${p.x}-${p.y}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[3px] w-[3px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion ? {} : { opacity: [0.05, 0.17, 0.05], y: [0, -7, 0] }
          }
          transition={{
            duration: 4.8 + i * 0.28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.08,
          }}
        />
      ))}
    </>
  );
}

function ShotPreview({ kind }: { kind: DesignShotPreview }) {
  switch (kind) {
    case "dashboard":
      return (
        <div className="flex h-full min-h-[200px] gap-2 p-3 sm:min-h-[220px] sm:p-4">
          <div className="flex w-[26%] flex-col gap-2 rounded-xl border border-white/10 bg-black/25 p-2 backdrop-blur-sm">
            <div className="h-2 w-3/4 rounded bg-white/25" />
            <div className="space-y-1.5 pt-1">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-1.5 rounded bg-white/12"
                  style={{ width: `${68 + n * 5}%` }}
                />
              ))}
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="h-14 rounded-xl border border-white/10 bg-gradient-to-r from-white/12 to-white/5 backdrop-blur-sm" />
            <div className="flex flex-1 gap-2">
              <div className="flex flex-[1.2] flex-col gap-2 rounded-xl border border-white/10 bg-black/20 p-2">
                <div className="flex gap-1 pt-1">
                  {[0.45, 0.7, 0.55, 0.85, 0.5].map((op, j) => (
                    <div
                      key={j}
                      className="flex-1 rounded-md bg-gradient-to-t from-[var(--accent)]/50 to-[var(--accent)]/15"
                      style={{ height: `${36 + j * 8}px`, opacity: op }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <div className="h-1/2 rounded-xl border border-white/10 bg-white/10" />
                <div className="h-1/2 rounded-xl border border-white/10 bg-white/[0.06]" />
              </div>
            </div>
          </div>
        </div>
      );
    case "mobile":
      return (
        <div className="flex h-full min-h-[200px] items-center justify-center py-6 sm:min-h-[220px]">
          <div className="relative w-[46%] max-w-[140px]">
            <div className="absolute -inset-1 rounded-[1.75rem] bg-gradient-to-b from-[var(--accent)]/35 to-transparent blur-md" />
            <div className="relative overflow-hidden rounded-[1.65rem] border border-white/20 bg-black/40 shadow-2xl backdrop-blur-md">
              <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-white/25" />
              <div className="space-y-2 p-3 pt-4">
                <div className="h-16 rounded-xl bg-gradient-to-br from-white/15 to-transparent" />
                <div className="h-2 w-full rounded bg-white/15" />
                <div className="h-2 w-4/5 rounded bg-white/10" />
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="aspect-square rounded-lg bg-white/10" />
                  <div className="aspect-square rounded-lg bg-white/10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    case "brand":
      return (
        <div className="flex h-full min-h-[200px] flex-col justify-between p-4 sm:min-h-[220px] sm:p-5">
          <div>
            <p className="font-serif text-2xl font-medium leading-tight tracking-tight text-white/90 sm:text-3xl">
              Onnesha
            </p>
            <p className="mt-2 max-w-[12rem] text-[10px] uppercase tracking-[0.2em] text-white/45">
              Digital product studio
            </p>
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="flex gap-2">
              {["bg-[var(--accent)]", "bg-violet-400/80", "bg-cyan-400/70"].map(
                (c, i) => (
                  <div
                    key={i}
                    className={`h-10 w-10 rounded-full border border-white/15 ${c}`}
                  />
                ),
              )}
            </div>
            <div className="h-14 w-24 rounded-lg border border-white/15 bg-white/10" />
          </div>
        </div>
      );
    case "design_system":
      return (
        <div className="grid h-full min-h-[200px] grid-cols-3 gap-2 p-3 sm:min-h-[220px] sm:gap-3 sm:p-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="flex flex-col rounded-lg border border-white/12 bg-black/25 p-2 backdrop-blur-sm"
            >
              <div className="mb-2 h-1 w-1/2 rounded bg-[var(--accent)]/50" />
              <div className="flex-1 space-y-1">
                <div className="h-1 rounded bg-white/15" />
                <div className="h-1 w-2/3 rounded bg-white/10" />
              </div>
              {n === 2 ? (
                <div className="mt-2 h-6 rounded border border-[var(--accent)]/40 bg-[var(--accent)]/15" />
              ) : (
                <div className="mt-2 h-6 rounded bg-white/10" />
              )}
            </div>
          ))}
        </div>
      );
    case "web_platform":
      return (
        <div className="flex h-full min-h-[200px] flex-col gap-2 p-3 sm:min-h-[220px] sm:p-4">
          <div className="flex h-7 items-center gap-1.5 rounded-lg border border-white/12 bg-black/30 px-2">
            <div className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-red-400/70" />
              <span className="h-2 w-2 rounded-full bg-amber-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            </div>
            <div className="ml-2 h-2 flex-1 rounded bg-white/10" />
          </div>
          <div className="flex flex-1 flex-col gap-2 rounded-xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-4">
            <div className="h-3 w-1/3 rounded-full bg-[var(--accent)]/50" />
            <div className="mt-2 h-2 max-w-[80%] rounded bg-white/18" />
            <div className="h-2 max-w-[60%] rounded bg-white/12" />
            <div className="mt-auto flex gap-2">
              <div className="h-9 flex-1 rounded-lg bg-[var(--accent)]/35" />
              <div className="h-9 w-20 rounded-lg border border-white/15 bg-white/10" />
            </div>
          </div>
        </div>
      );
    case "ai_product":
      return (
        <div className="flex h-full min-h-[200px] gap-2 p-3 sm:min-h-[220px] sm:p-4">
          <div className="hidden w-[28%] flex-col gap-2 rounded-xl border border-white/10 bg-black/30 p-2 sm:flex">
            <Layers className="h-4 w-4 text-[var(--accent)]" />
            <div className="mt-2 space-y-1">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-1.5 rounded bg-white/12" />
              ))}
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-xl border border-white/10 bg-black/25 p-3">
            <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm border border-white/10 bg-white/12 px-3 py-2">
              <div className="h-1.5 w-full rounded bg-white/25" />
              <div className="mt-1 h-1.5 w-4/5 rounded bg-white/15" />
            </div>
            <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[var(--accent)]/35 bg-[var(--accent)]/12 px-3 py-2">
              <div className="h-1.5 w-full rounded bg-white/30" />
              <div className="mt-1 h-1.5 w-[92%] rounded bg-white/20" />
              <div className="mt-1 h-1.5 w-2/3 rounded bg-white/12" />
            </div>
            <div className="mt-auto flex gap-2 border-t border-white/10 pt-2">
              <div className="h-8 flex-1 rounded-lg bg-white/10" />
              <div className="h-8 w-8 rounded-lg bg-[var(--accent)]/40" />
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

function GalleryCard({
  shot,
  index,
  inView,
  reduceMotion,
  masonryLayout,
}: {
  shot: DesignShot;
  index: number;
  inView: boolean;
  reduceMotion: boolean;
  masonryLayout: boolean;
}) {
  const href =
    shot.source === "dribbble" ? siteConfig.dribbbleUrl : siteConfig.behanceUrl;
  const spanClass = masonryLayout
    ? (GRID_SPAN[shot.id] ?? "lg:col-span-6")
    : "lg:col-span-4";

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: 0.08 + index * 0.07,
        duration: 0.58,
        ease: easePremium,
      }}
      className={`${spanClass}`}
    >
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/gallery block h-full outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_45%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
      >
        <motion.div
          whileHover={{
            y: -10,
            transition: { duration: 0.38, ease: easePremium },
          }}
          className="relative h-full"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[color-mix(in_oklab,var(--accent)_24%,transparent)] via-[color-mix(in_oklab,#86198f_10%,transparent)] to-transparent opacity-30 blur-xl transition-opacity duration-500 group-hover/gallery:opacity-90"
          />
          <div className="relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_42%,transparent)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_24px_64px_-34px_rgba(0,0,0,0.78)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 group-hover/gallery:border-[color-mix(in_oklab,var(--accent)_40%,transparent)] group-hover/gallery:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_36px_88px_-26px_var(--accent-soft)] dark:bg-[color-mix(in_oklab,var(--surface)_30%,transparent)] sm:min-h-[360px]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.08] transition-opacity duration-500 group-hover/gallery:opacity-[0.12]"
              style={{
                background:
                  "linear-gradient(165deg, rgba(255,255,255,0.15) 0%, transparent 50%)",
              }}
            />

            <div className="pointer-events-none absolute left-4 top-4 z-20 flex max-w-[calc(100%-2rem)] flex-wrap gap-2">
              <span className="rounded-full border border-[color-mix(in_oklab,var(--accent)_38%,transparent)] bg-[color-mix(in_oklab,var(--background)_55%,transparent)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground)] shadow-lg backdrop-blur-md">
                {shot.floatingLabel}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                  shot.source === "dribbble"
                    ? "border border-pink-400/35 bg-pink-500/15 text-pink-100"
                    : "border border-sky-400/35 bg-sky-500/15 text-sky-100"
                }`}
              >
                {shot.source}
              </span>
            </div>

            <div className="relative flex-1 overflow-hidden pt-14">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${shot.imageGradient} opacity-90 transition-opacity duration-500 group-hover/gallery:opacity-100`}
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_0%,rgba(255,255,255,0.12),transparent_55%)]" />
              <motion.div
                className="relative h-full"
                animate={
                  reduceMotion || !inView
                    ? {}
                    : { y: [0, -4, 0] }
                }
                transition={{
                  duration: 7 + index * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.15,
                }}
              >
                <motion.div
                  className="relative h-full origin-center"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.45, ease: easePremium }}
                >
                  <div className="absolute inset-0 backdrop-blur-[2px]" />
                  <ShotPreview kind={shot.preview} />
                </motion.div>
              </motion.div>
            </div>

            <div className="relative border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] bg-[color-mix(in_oklab,var(--background)_35%,transparent)] p-5 backdrop-blur-md">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold tracking-tight text-[var(--foreground)] sm:text-lg">
                    {shot.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                      {shot.industry}
                    </span>
                    <span className="text-[var(--border)]">·</span>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                      {shot.platform}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[color-mix(in_oklab,var(--muted)_92%,var(--foreground))]">
                    {shot.direction}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--accent)_32%,transparent)] bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] text-[var(--accent)] transition-transform duration-300 group-hover/gallery:translate-x-0.5 group-hover/gallery:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

const TABS: { id: SourceFilter; label: string }[] = [
  { id: "all", label: "All frames" },
  { id: "dribbble", label: "Dribbble" },
  { id: "behance", label: "Behance" },
];

export function DesignFeed() {
  const sectionRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 48, y: 42 });
  const [filter, setFilter] = useState<SourceFilter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return designShots;
    return designShots.filter((s) => s.source === filter);
  }, [filter]);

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
      id="design"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <DesignFeedBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

      <div ref={ref} className={`relative z-10 ${sectionContainerClass}`}>
        <div className="flex flex-col gap-10 xl:flex-row xl:items-end xl:justify-between xl:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, ease: easePremium }}
            className="max-w-3xl xl:max-w-4xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
              Creative showcase
            </p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--foreground)] sm:text-4xl sm:leading-[1.06] lg:text-[2.65rem]">
              Visual work on{" "}
              <span className="design-feed-heading-accent inline">
                Dribbble &amp; Behance
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[color-mix(in_oklab,var(--muted)_94%,var(--foreground))] sm:text-lg">
              Selected frames from product explorations, interface systems, and
              modern digital experiences crafted by Onnesha.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1, ease: easePremium }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between xl:flex-col xl:items-stretch xl:gap-5"
          >
            <div
              className="relative inline-flex rounded-full border border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-[color-mix(in_oklab,var(--surface)_45%,transparent)] p-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-xl dark:bg-[color-mix(in_oklab,var(--surface)_32%,transparent)]"
              role="tablist"
              aria-label="Filter portfolio by source"
            >
              {TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`relative z-10 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 sm:px-5 ${
                      active
                        ? "text-[var(--accent-fg)]"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="design-feed-source-tab"
                        className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_0_36px_-10px_var(--accent-soft),inset_0_1px_0_0_rgba(255,255,255,0.2)]"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    ) : null}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={siteConfig.dribbbleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/drib relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_38%,transparent),0_12px_40px_-14px_var(--accent-soft)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_50%,transparent),0_18px_48px_-12px_var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_48%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                <span className="relative z-10">Open Dribbble</span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover/drib:opacity-100"
                />
              </Link>
              <Link
                href={siteConfig.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/be inline-flex items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-[color-mix(in_oklab,var(--surface)_38%,transparent)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[color-mix(in_oklab,var(--accent)_42%,transparent)] hover:shadow-[0_0_40px_-16px_var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_40%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Open Behance
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-5 lg:grid-cols-12 lg:gap-6 lg:gap-y-8"
        >
          {filtered.map((shot, i) => (
            <GalleryCard
              key={shot.id}
              shot={shot}
              index={i}
              inView={inView}
              reduceMotion={reduceMotion}
              masonryLayout={filter === "all"}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
