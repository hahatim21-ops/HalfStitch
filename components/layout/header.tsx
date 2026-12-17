"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { useStudio } from "@/components/providers/studio-provider";
import { useLenis } from "@/components/providers/smooth-scroll";
import { ThemeToggle } from "@/components/providers/theme-toggle";
import { GarmentImg } from "@/components/motion/flip-garment";
import { HSMark, WhatsAppIcon } from "./icons";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/methods", label: "Methods" },
  { href: "/showroom", label: "Showroom" },
  { href: "/work", label: "Our Work" },
  { href: "/express", label: "Express" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const { quote } = useStudio();
  const lenis = useLenis();
  const pathname = usePathname();
  const closeTimer = useRef<number | undefined>(undefined);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (mega || mobile) return;
    setHidden(y > prev && y > 200);
  });

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    if (mobile) lenis?.stop();
    else lenis?.start();
  }, [mobile, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMega(false), setMobile(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    closeTimer.current = window.setTimeout(() => setMega(false), 140);
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[100]"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={cn(
            "mx-auto flex h-16 items-center gap-4 px-4 transition-[background-color,backdrop-filter,border-color] duration-500 sm:px-6 lg:h-[72px] lg:px-10",
            scrolled || mega ? "border-b border-line bg-bg/70 backdrop-blur-xl" : "border-b border-transparent",
          )}
        >
          <Link href="/" className="flex items-center gap-2" aria-label="HALFSTITCH home">
            <HSMark className="size-6 text-accent" />
            <span className="font-display text-[1.45rem] tracking-wide">HALFSTITCH</span>
          </Link>

          <nav aria-label="Main" className="mx-auto hidden items-center gap-1 lg:flex">
            <div onMouseEnter={openMega} onMouseLeave={closeMega} className="relative">
              <button
                type="button"
                aria-expanded={mega}
                aria-controls="mega-menu"
                onClick={() => setMega((m) => !m)}
                className="flex items-center gap-1 rounded-full px-3 py-2 text-sm text-fg/80 transition-colors hover:text-fg"
              >
                Services <ChevronDown className={cn("size-3.5 transition-transform", mega && "rotate-180")} />
              </button>
            </div>
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "relative rounded-full px-3 py-2 text-sm transition-colors hover:text-fg",
                  pathname.startsWith(n.href) ? "text-fg" : "text-fg/70",
                )}
              >
                {n.label}
                {pathname.startsWith(n.href) && <span className="absolute inset-x-3 -bottom-0.5 h-[2px] text-accent stitch-border" />}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <ThemeToggle className="hidden sm:grid" />
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us"
              className="hidden size-9 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent sm:grid"
            >
              <WhatsAppIcon className="size-[18px]" />
            </a>
            <Link
              href="/#quote"
              className="rounded-full bg-accent px-4 py-2 font-mono text-xs font-bold text-accent-ink transition-transform hover:scale-[1.04]"
            >
              //quote{quote.length ? ` (${quote.length})` : ""}
            </Link>
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full border border-line lg:hidden"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              onClick={() => setMobile((m) => !m)}
            >
              {mobile ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* mega menu */}
        <AnimatePresence>
          {mega && (
            <motion.div
              id="mega-menu"
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
              initial={{ opacity: 0, y: -12, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-bg/90 backdrop-blur-xl lg:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-[1fr_3fr] gap-10 px-10 py-10">
                <div>
                  <p className="label text-muted">//services</p>
                  <p className="font-display mt-3 text-5xl">Everything your team wears.</p>
                  <Link href="/#services" className="label mt-6 inline-block text-accent underline underline-offset-4">
                    //see the grid
                  </Link>
                </div>
                <ul className="grid grid-cols-3 gap-x-6 gap-y-1">
                  {services.map((s, i) => (
                    <motion.li
                      key={s.slug}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * i + 0.1 }}
                    >
                      <Link
                        href={`/services/${s.slug}`}
                        className="group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-surface"
                      >
                        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-surface-2 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                          <GarmentImg
                            art={{ kind: s.kind, color: s.color, accent: s.accent }}
                            alt=""
                            className="size-9 transition-transform duration-500 [transform-origin:50%_0%] group-hover:[animation:sway_0.9s_ease-in-out_infinite]"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium group-hover:text-accent">{s.name}</span>
                          <span className="block truncate text-xs text-muted">{s.short}</span>
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            className="fixed inset-0 z-[99] overflow-y-auto bg-bg pt-20 lg:hidden"
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col px-5 pb-10">
              {[{ href: "/#services", label: "Services" }, ...NAV].map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
                  className="border-b border-line"
                >
                  <Link href={n.href} className="font-display block py-3 text-5xl" onClick={() => setMobile(false)}>
                    {n.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 grid grid-cols-2 gap-2 text-sm">
                {services.slice(0, 8).map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="text-muted hover:text-accent" onClick={() => setMobile(false)}>
                    {s.name}
                  </Link>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-3">
                <ThemeToggle />
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="label text-accent">
                  //whatsapp {site.phone}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
