import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const NAV_LINKS = [
  { label: "WORKS", href: "#works" },
  { label: "ABOUT", href: "#about" },
  { label: "TESTIMONIAL", href: "#testimonials" },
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
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
        >
          <nav
            aria-label="Floating navigation"
            className="flex items-center gap-4 sm:gap-7 bg-white/95 backdrop-blur-md border border-[#E2DFD5] shadow-[0_8px_30px_rgba(21,24,22,0.08)] rounded-full px-5 sm:px-8 py-2.5"
          >
            <a
              href="#top"
              className="font-signature text-xl text-[#151816] hover:text-[#0E6642] transition-colors pr-1 hidden sm:inline-block"
            >
              Zulfikar
            </a>
            <div className="h-3.5 w-px bg-[#DFDCD2] hidden sm:block" />
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-micro text-[10px] sm:text-[11px] font-medium text-[#151816] hover:text-[#0E6642] transition-colors"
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
