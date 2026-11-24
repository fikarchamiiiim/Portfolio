import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

const NAV_LINKS = [
  { label: "WORKS", href: "#works" },
  { label: "ABOUT", href: "#about" },
  { label: "SETUP", href: "#workstation" },
  { label: "CONTACT", href: "#contact" },
];

export default function Hero() {
  return (
    <section id="top" className="w-full px-3 sm:px-5 md:px-8 pt-3 sm:pt-5 md:pt-7">
      <div className="relative max-w-[1360px] mx-auto bg-[#F0EDE6] border border-[#E2DED5] overflow-hidden rounded-[6px] min-h-[640px] sm:min-h-[710px] lg:min-h-[790px] flex flex-col justify-between">
        {/* Clean Editorial Masthead Bar */}
        <header className="relative z-30 flex items-center justify-between px-5 sm:px-10 md:px-12 py-5 sm:py-6 border-b border-[#DCD8CE]">
          {/* Editorial Serif Wordmark */}
          <a
            href="#top"
            className="font-editorial-serif italic text-3xl sm:text-[34px] text-[#16181D] hover:text-[#16325B] transition-colors leading-none"
          >
            {PORTFOLIO_DATA.firstName}.
          </a>

          {/* Center Minimal Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-micro text-[11px] font-medium text-[#16181D] hover:text-[#C4552D] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Compact Horizontal Socials */}
          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href={PORTFOLIO_DATA.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-micro text-[10px] sm:text-[11px] font-medium text-[#16181D] hover:text-[#16325B] transition-colors"
            >
              GH
            </a>
            <a
              href={PORTFOLIO_DATA.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-micro text-[10px] sm:text-[11px] font-medium text-[#16181D] hover:text-[#16325B] transition-colors"
            >
              LI
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              className="font-micro text-[10px] sm:text-[11px] font-medium text-[#C4552D] hover:text-[#16325B] transition-colors"
            >
              EMAIL
            </a>
          </div>
        </header>

        {/* Mobile Nav Strip */}
        <nav
          aria-label="Mobile navigation"
          className="relative z-30 flex md:hidden items-center justify-center gap-5 py-3 border-b border-[#DCD8CE]/70"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-micro text-[10px] font-medium text-[#16181D] hover:text-[#16325B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Main Editorial Poster Stage */}
        <div className="relative flex-1 flex flex-col justify-between pt-6 sm:pt-8">
          {/* Subtle Top Sub-Masthead */}
          <div className="relative z-30 px-5 sm:px-10 md:px-12 flex items-center justify-between text-[#555B66]">
            <span className="font-micro text-[10px] sm:text-[11px]">
              PORTFOLIO — {PORTFOLIO_DATA.name.toUpperCase()}
            </span>
            <span className="font-micro text-[10px] sm:text-[11px] hidden sm:inline">
              6+ YEARS · FULL-STACK &amp; AI SYSTEMS
            </span>
          </div>

          {/* Layered Display Typography + Cutout Portrait */}
          <div className="relative w-full flex-1 flex flex-col justify-end mt-4">
            <h1 className="sr-only">
              {PORTFOLIO_DATA.name} — Full-Stack &amp; AI Engineer
            </h1>

            {/* Giant Prussian Navy Editorial Poster Type */}
            <div
              aria-hidden="true"
              className="relative z-10 w-full px-4 sm:px-10 md:px-12 pb-10 sm:pb-14 md:pb-16 select-none text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-display-editorial text-[#16325B] text-[22vw] sm:text-[18vw] lg:text-[215px] xl:text-[245px] leading-[0.84]"
              >
                {PORTFOLIO_DATA.roleTop}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display-editorial text-[#16325B]/90 text-[18vw] sm:text-[15.5vw] lg:text-[185px] xl:text-[212px] leading-[0.86] mt-1 sm:mt-2"
              >
                {PORTFOLIO_DATA.roleBottom}
              </motion.div>
            </div>

            {/* Cutout Portrait grounded cleanly at bottom center */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
            >
              <img
                src={PORTFOLIO_DATA.heroImage}
                alt={PORTFOLIO_DATA.name}
                className="h-[330px] sm:h-[450px] md:h-[520px] lg:h-[580px] w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(22,24,29,0.16)]"
              />
            </motion.div>

            {/* Bottom-Left Editorial Bio Caption */}
            <motion.aside
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="hidden lg:block absolute left-12 bottom-8 z-30 max-w-[235px]"
            >
              <p className="font-micro text-[10px] leading-[1.7] text-[#16181D]/85">
                {PORTFOLIO_DATA.shortBio}
              </p>
            </motion.aside>

            {/* Bottom-Right Scroll Cue */}
            <motion.a
              href="#works"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden lg:inline-flex items-center gap-2 absolute right-12 bottom-8 z-30 font-micro text-[10px] text-[#16181D] hover:text-[#C4552D] transition-colors"
            >
              <span>SELECTED WORKS</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Mobile Bio Caption */}
      <div className="lg:hidden max-w-[1360px] mx-auto px-2 pt-4">
        <p className="font-micro text-[10px] leading-[1.7] text-[#555B66] max-w-md">
          {PORTFOLIO_DATA.shortBio}
        </p>
      </div>
    </section>
  );
}
