"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#case-studies", label: "Case studies" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-xl"
    >
      <div className="relative mx-auto flex h-16 w-full max-w-[1700px] items-center justify-between px-4 sm:px-6 xl:px-[120px] 2xl:px-[150px]">
        <Link
          href="/"
          className="logo-onnesha z-10 shrink-0 transition-opacity duration-300 hover:opacity-90"
        >
          ONNESHA
        </Link>
        <nav className="absolute left-1/2 top-1/2 hidden max-w-[min(52vw,520px)] -translate-x-1/2 -translate-y-1/2 flex-wrap justify-center gap-x-5 gap-y-1 md:flex lg:max-w-none lg:gap-x-7">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs text-[var(--muted)] transition-colors duration-300 ease-out hover:text-[color-mix(in_oklab,var(--accent)_82%,var(--foreground))] lg:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="z-10 flex shrink-0 items-center gap-3">
          {mounted && (
            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--foreground)] transition-colors hover:border-[color-mix(in_oklab,var(--accent)_45%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_40%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          )}
          <Link
            href="#contact"
            className="group relative hidden overflow-hidden rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_35%,transparent),0_10px_36px_-12px_var(--accent-soft)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_48%,transparent),0_14px_44px_-10px_var(--accent-soft)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--accent)_50%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] sm:inline-flex"
          >
            <span className="relative z-10">{siteConfig.headerCta}</span>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
            />
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
