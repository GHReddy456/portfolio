import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", to: "/", index: "00" },
  { label: "Hardware", to: "/hardware", index: "01" },
  { label: "Software", to: "/software", index: "02" },
  { label: "Research", to: "/research", index: "03" },
  { label: "Achievements", to: "/achievements", index: "04" },
  { label: "About", to: "/about", index: "05" },
  { label: "Contact", to: "/contact", index: "06" },
];

export function Navigation() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onOpenMenu = () => setMenuOpen(true);
    window.addEventListener("portfolio:open-menu", onOpenMenu);
    return () => window.removeEventListener("portfolio:open-menu", onOpenMenu);
  }, []);

  useEffect(() => {
    let raf = 0;

    const updateProgress = () => {
      raf = 0;
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      setScrollProgress(ratio);
      setPastHero(window.scrollY >= window.innerHeight * 0.72);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isRouteActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <a
        href="#main-content"
        className="button-sm fixed left-4 top-4 z-[90] -translate-y-24 rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 text-white transition-transform duration-300 focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-4 z-50 px-4 transition-all duration-300 sm:px-6",
          location.pathname === "/" && !pastHero && !menuOpen
            ? "-translate-y-4 opacity-0"
            : "translate-y-0 opacity-100"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-[#272727] bg-[#181818]/80 px-4 py-2 backdrop-blur-md",
            location.pathname === "/" && !pastHero && !menuOpen
              ? "pointer-events-none"
              : "pointer-events-auto"
          )}
        >
          <div className="flex items-center gap-3">
            <Link
              to="/"
              aria-label="Return to landing experience"
              className="interactive-press title-3 flex min-h-11 items-center gap-2 rounded-lg px-2 text-white tracking-wider hover:text-white/80"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-white" aria-hidden="true" />
              <span>HARI.</span>
            </Link>

            {location.pathname !== "/" ? (
              <Link
                to="/"
                className="caption-4 hidden items-center gap-1 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-1.5 text-[#A3A3A3] transition-colors duration-300 hover:border-[#313131] hover:text-white sm:inline-flex"
              >
                <span>Surface</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </Link>
            ) : null}
          </div>

          <div className="flex items-center gap-4">
            <div
              className="hidden items-center gap-2 sm:flex"
              aria-label={`Scroll progress ${Math.round(scrollProgress * 100)} percent`}
            >
              <span className="caption-5 font-mono text-[#A3A3A3]">
                {String(Math.round(scrollProgress * 100)).padStart(2, "0")}%
              </span>
              <div className="h-1 w-16 overflow-hidden rounded-full bg-[#272727]">
                <div
                  className="h-full w-full origin-left bg-white motion-weighted transition-transform duration-300"
                  style={{ transform: `scaleX(${scrollProgress})` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="full-navigation-panel"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="interactive-press button-sm flex min-h-11 min-w-11 items-center gap-2 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-2 text-white hover:border-[#313131] hover:bg-[#272727]"
            >
              <span>{menuOpen ? "CLOSE." : "MENU."}</span>
              <span className="relative flex h-4 w-4 items-center justify-center">
                <List
                  size={16}
                  weight="regular"
                  aria-hidden="true"
                  style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                  className={cn(
                    "absolute transition-all duration-500",
                    menuOpen ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
                  )}
                />
                <X
                  size={16}
                  weight="regular"
                  aria-hidden="true"
                  style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                  className={cn(
                    "absolute transition-all duration-500",
                    menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="full-navigation-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex min-h-dvh flex-col justify-between bg-[#000000]/95 px-6 pb-8 pt-24 backdrop-blur-xl sm:px-12"
          >
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-3">
              <p className="caption-4 mb-2 uppercase tracking-widest text-[#A3A3A3]">
                Navigation Directory
              </p>
              <ul className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(item.to);
                  const delay = Math.min(idx * 0.055, 0.35);
                  return (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{
                        duration: 0.45,
                        delay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        to={item.to}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "interactive-press group flex min-h-12 items-center justify-between rounded-2xl border px-4 py-3 transition-colors duration-300",
                          active
                            ? "border-[#FFFFFF]/30 bg-[#1F1F1F] text-white"
                            : "border-[#272727] bg-[#181818] text-[#A3A3A3] hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <span className="caption-4 font-mono text-[#A3A3A3]">
                            {item.index}
                          </span>
                          <span className="heading-5 sm:heading-4">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {active ? (
                            <span className="caption-4 rounded-md border border-[#313131] bg-[#272727] px-2 py-1 text-white">
                              Current
                            </span>
                          ) : null}
                          <ArrowUpRight
                            size={20}
                            weight="regular"
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </div>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            <div className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-4 border-t border-[#272727] pt-6 sm:flex-row sm:items-center">
              <p className="caption-2 text-[#A3A3A3]">
                Gaddam Harieswar Reddy · Beyond the Surface
              </p>
              <p className="caption-4 font-mono text-[#A3A3A3]">
                Two worlds. One mind. Limitless possibilities.
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
