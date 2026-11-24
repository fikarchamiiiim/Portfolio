import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PORTFOLIO_DATA } from "../constants";

const NAV_LINKS = [
  { label: "WORKS", href: "#works" },
  { label: "ABOUT", href: "#about" },
  { label: "SETUP", href: "#workstation" },
  { label: "REVIEWS", href: "#testimonials" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
        >
          <nav
            aria-label="Floating navigation"
            className="flex items-center gap-4 sm:gap-6 bg-[#FAF9F6]/95 backdrop-blur-md border border-[#DCD8CE] shadow-[0_8px_28px_rgba(22,24,29,0.07)] rounded-full px-5 sm:px-7 py-2.5"
          >
            <a
              href="#top"
              className="font-editorial-serif italic text-xl text-[#16325B] hover:text-[#C4552D] transition-colors pr-1 hidden sm:inline-block"
            >
              {PORTFOLIO_DATA.firstName}.
            </a>
            <div className="h-3.5 w-px bg-[#DCD8CE] hidden sm:block" />
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-micro text-[10px] sm:text-[11px] font-medium text-[#16181D] hover:text-[#16325B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
