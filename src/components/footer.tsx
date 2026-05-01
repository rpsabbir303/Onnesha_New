"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  Layers3,
  Mail,
  Palette,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  footerNav,
  footerSection,
  sectionContainerClass,
  siteConfig,
} from "@/lib/site-config";

const easePremium = [0.22, 1, 0.36, 1] as const;

const PARTICLES = [
  { x: 10, y: 22 },
  { x: 88, y: 30 },
  { x: 42, y: 78 },
  { x: 72, y: 12 },
  { x: 24, y: 56 },
  { x: 58, y: 88 },
] as const;

const socialLinks = [
  {
    href: siteConfig.dribbbleUrl,
    label: "Dribbble",
    Icon: Palette,
  },
  {
    href: siteConfig.behanceUrl,
    label: "Behance",
    Icon: Layers3,
  },
  {
    href: siteConfig.linkedinUrl,
    label: "LinkedIn",
    Icon: BriefcaseBusiness,
  },
  {
    href: siteConfig.githubUrl,
    label: "GitHub",
    Icon: Code2,
  },
] as const;

function FooterBackdrop({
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
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-48 bg-gradient-to-b from-transparent via-[color-mix(in_oklab,var(--background)_50%,transparent)] to-[var(--background)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.38] transition-[background] duration-700 ease-out dark:opacity-[0.48]"
        style={{
          background: `radial-gradient(1000px circle at ${spotlight.x}% ${spotlight.y}%, color-mix(in oklab, var(--accent) 12%, transparent), transparent 58%)`,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-[8%] bottom-[5%] z-0 h-[min(52vw,380px)] w-[min(52vw,380px)] rounded-full bg-[color-mix(in_oklab,#ff014f_11%,transparent)] blur-[100px]"
        animate={
          reduceMotion ? false : { scale: [1, 1.06, 1], opacity: [0.32, 0.48, 0.32] }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[4%] top-[8%] z-0 h-[min(48vw,340px)] w-[min(48vw,340px)] rounded-full bg-[color-mix(in_oklab,#701a75_12%,transparent)] blur-[96px]"
        animate={
          reduceMotion ? false : { scale: [1.05, 1, 1.05], opacity: [0.28, 0.42, 0.28] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.26] mix-blend-soft-light dark:opacity-[0.38]"
        style={{
          background:
            "radial-gradient(ellipse 58% 40% at 35% 70%, color-mix(in oklab, var(--accent) 7%, transparent), transparent), radial-gradient(ellipse 44% 38% at 75% 25%, color-mix(in oklab, #86198f 9%, transparent), transparent)",
          animation: reduceMotion ? "none" : "services-mesh-drift 24s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.018] dark:opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          animation: reduceMotion ? "none" : "hero-noise 22s ease-in-out infinite",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, color-mix(in oklab, var(--border) 28%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 28%, transparent) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 96% 82% at 50% 62%, black 4%, transparent 76%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 96% 82% at 50% 62%, black 4%, transparent 76%)",
        }}
        animate={reduceMotion ? false : { opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_88%_78%_at_50%_100%,transparent_0%,var(--background)_72%)]"
      />
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`ft-${p.x}-${p.y}`}
          aria-hidden
          className="pointer-events-none absolute z-0 h-[2px] w-[2px] rounded-full bg-[var(--accent)]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={
            reduceMotion ? {} : { opacity: [0.04, 0.14, 0.04], y: [0, -5, 0] }
          }
          transition={{
            duration: 5 + i * 0.25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
        />
      ))}
    </>
  );
}

function MagneticSocialLink({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: (typeof socialLinks)[number]["Icon"];
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 28 });
  const springY = useSpring(y, { stiffness: 320, damping: 28 });

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * 0.12);
    y.set((e.clientY - cy) * 0.12);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ x: springX, y: springY }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group/soc relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[color-mix(in_oklab,var(--foreground)_11%,transparent)] bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-[color-mix(in_oklab,var(--accent)_42%,transparent)] hover:shadow-[0_0_36px_-14px_var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_45%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] dark:bg-[color-mix(in_oklab,var(--surface)_28%,transparent)]"
    >
      <Icon
        className="relative z-10 h-4 w-4 text-[var(--accent)] transition-transform duration-300 group-hover/soc:scale-110"
        aria-hidden
      />
      <span className="relative z-10">{label}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent transition-transform duration-500 ease-out group-hover/soc:scale-x-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--accent)_12%,transparent)] to-transparent opacity-0 transition-opacity duration-500 group-hover/soc:opacity-100"
      />
    </motion.a>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion() ?? false;
  const [spotlight, setSpotlight] = useState({ x: 50, y: 70 });
  const year = new Date().getFullYear();

  function handleMove(e: React.MouseEvent<HTMLElement>) {
    const el = footerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMove}
      className="relative overflow-hidden pb-14 pt-16 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24"
    >
      <FooterBackdrop spotlight={spotlight} reduceMotion={reduceMotion} />

      <div ref={ref} className={`relative z-10 ${sectionContainerClass}`}>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.58, ease: easePremium }}
            className="lg:col-span-4"
          >
            <Link
              href="/"
              className="footer-wordmark group/logo inline-block transition-[filter] duration-300 hover:opacity-95"
            >
              ONNESHA
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[color-mix(in_oklab,var(--muted)_94%,var(--foreground))] sm:text-[0.9375rem] sm:leading-relaxed">
              {footerSection.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {footerSection.microBadges.map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.12 + i * 0.05,
                    duration: 0.45,
                    ease: easePremium,
                  }}
                  className="inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--foreground)_9%,transparent)] bg-[color-mix(in_oklab,var(--surface)_35%,transparent)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] backdrop-blur-sm"
                >
                  {line}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.58, delay: 0.06, ease: easePremium }}
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-2 lg:gap-x-8"
          >
            <p className="col-span-full text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Navigate
            </p>
            {footerNav.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.1 + i * 0.03,
                  duration: 0.45,
                  ease: easePremium,
                }}
              >
                <Link
                  href={item.href}
                  className="group/nav relative inline-block text-sm text-[color-mix(in_oklab,var(--muted)_92%,var(--foreground))] transition-colors duration-300 hover:text-[var(--foreground)]"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent)_40%,transparent)] transition-transform duration-300 ease-out group-hover/nav:scale-x-100"
                  />
                </Link>
              </motion.div>
            ))}
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.58, delay: 0.12, ease: easePremium }}
            className="flex flex-col gap-6 lg:col-span-4"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                Connect
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {socialLinks.map((s) => (
                  <MagneticSocialLink
                    key={s.label}
                    href={s.href}
                    label={s.label}
                    Icon={s.Icon}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-[color-mix(in_oklab,var(--foreground)_9%,transparent)] bg-[color-mix(in_oklab,var(--surface)_32%,transparent)] p-4 backdrop-blur-md dark:bg-[color-mix(in_oklab,var(--surface)_22%,transparent)]">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                Direct
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] transition-colors hover:underline"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden />
                {siteConfig.email}
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: easePremium }}
          className="relative mt-16 sm:mt-20"
        >
          <div
            aria-hidden
            className="h-px w-full bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--accent)_35%,var(--border))] to-transparent opacity-80"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(80%,480px)] -translate-x-1/2 bg-[var(--accent)] opacity-[0.35] blur-[6px]"
          />
          <div className="flex flex-col gap-3 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[color-mix(in_oklab,var(--muted)_88%,var(--foreground))] sm:text-sm">
              © {year} {siteConfig.legalName} Studio —{" "}
              <span className="text-[color-mix(in_oklab,var(--foreground)_75%,var(--muted))]">
                {footerSection.closingTagline}
              </span>
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
              {siteConfig.brandName} · Digital product studio
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
