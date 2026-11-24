import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "../constants";

const NAV_LINKS = [
  { label: "WORKS", href: "#works" },
  { label: "ABOUT", href: "#about" },
  { label: "TESTIMONIAL", href: "#testimonials" },
  { label: "CONTACT", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "GITHUB", href: PORTFOLIO_DATA.socials.github, external: true },
  { label: "LINKEDIN", href: PORTFOLIO_DATA.socials.linkedin, external: true },
  { label: "EMAIL", href: `mailto:${PORTFOLIO_DATA.email}`, external: false },
  { label: "WORKSTATION", href: "#workstation", external: false },
];

export default function Hero() {
  return (
    <section id="top" className="w-full px-3 sm:px-5 md:px-8 pt-3 sm:pt-5 md:pt-7">
      <div className="relative max-w-[1360px] mx-auto bg-[#ECEAE1] overflow-hidden rounded-[4px] min-h-[620px] sm:min-h-[700px] lg:min-h-[790px] flex flex-col justify-between">
        {/* Subtle sweeping translucent editorial arc like the reference */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 780"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover z-20"
          preserveAspectRatio="none"
        >
          <path
            d="M -80 340 C 260 110, 680 120, 1280 260"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d="M -120 690 C 240 530, 560 440, 1280 420"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        {/* Top Bar inside stone hero frame */}
        <header className="relative z-30 flex items-start justify-between px-5 sm:px-10 md:px-12 pt-6 sm:pt-8">
          {/* Script Signature Wordmark */}
          <a
            href="#top"
            className="font-signature text-3xl sm:text-4xl text-[#151816] hover:text-[#0E6642] transition-colors leading-none pt-1"
          >
            {PORTFOLIO_DATA.firstName}
          </a>

          {/* Center White Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10 bg-white rounded-full px-9 py-3.5 shadow-[0_2px_16px_rgba(21,24,22,0.04)]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-micro text-[11px] font-medium text-[#151816] hover:text-[#0E6642] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Vertical Social Links Stack */}
          <div className="flex flex-col items-end gap-1.5 pt-1">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                className="font-micro text-[10px] sm:text-[11px] font-medium text-[#151816] hover:text-[#0E6642] transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>
        </header>

        {/* Mobile Pill Navigation */}
        <nav
          aria-label="Mobile navigation"
          className="relative z-30 flex md:hidden items-center justify-center gap-4 bg-white rounded-full mx-auto mt-4 px-5 py-2.5 shadow-sm"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-micro text-[10px] font-medium text-[#151816] hover:text-[#0E6642]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Main Hero Editorial Stage */}
        <div className="relative flex-1 flex flex-col justify-end pt-6 sm:pt-8">
          {/* Greeting line */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-30 text-center font-display-editorial text-xl sm:text-2xl md:text-[28px] text-[#151816] tracking-[0.04em] mb-4 sm:mb-6"
          >
            HI THERE, I&apos;M {PORTFOLIO_DATA.firstName.toUpperCase()}
          </motion.p>

          {/* Layered Typography + Cutout Portrait */}
          <div className="relative w-full flex-1 flex flex-col justify-end pb-0">
            {/* Giant Emerald Display Typography */}
            <h1 className="sr-only">
              {PORTFOLIO_DATA.name} — Full-Stack &amp; AI Engineer
            </h1>

            <div
              aria-hidden="true"
              className="relative z-10 w-full px-4 sm:px-10 md:px-14 pb-8 sm:pb-12 md:pb-16 select-none"
            >
              {/* Row 1: FULL [space for portrait] STACK */}
              <div className="flex items-center justify-between gap-2">
                <motion.span
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display-editorial text-[#0E6642] text-[20vw] sm:text-[15.5vw] lg:text-[185px] xl:text-[215px] leading-[0.86]"
                >
                  {PORTFOLIO_DATA.roleTopLeft}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display-editorial text-[#0E6642] text-[20vw] sm:text-[15.5vw] lg:text-[185px] xl:text-[215px] leading-[0.86]"
                >
                  {PORTFOLIO_DATA.roleTopRight}
                </motion.span>
              </div>

              {/* Row 2: AI ENGINEER + </> emblem */}
              <div className="flex items-center justify-between mt-4 sm:mt-8 md:mt-10">
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display-editorial text-[#0E6642] text-[15vw] sm:text-[12.5vw] lg:text-[152px] xl:text-[178px] leading-[0.88]"
                >
                  {PORTFOLIO_DATA.roleBottom}
                </motion.span>

                {/* Crisp </> Code Emblem matching reference */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="hidden sm:flex items-center justify-center pr-2 lg:pr-8"
                >
                  <svg
                    viewBox="0 0 120 90"
                    className="w-16 h-12 sm:w-24 sm:h-18 lg:w-32 lg:h-24 text-[#0E6642]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="32 22 10 45 32 68" />
                    <polyline points="88 22 110 45 88 68" />
                    <line x1="70" y1="12" x2="50" y2="78" />
                  </svg>
                </motion.div>
              </div>
            </div>

            {/* Cutout Portrait centered and grounded at bottom edge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-15 flex justify-center"
            >
              <img
                src={PORTFOLIO_DATA.heroImage}
                alt={PORTFOLIO_DATA.name}
                className="h-[340px] sm:h-[460px] md:h-[540px] lg:h-[600px] w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(21,24,22,0.16)]"
              />
            </motion.div>

            {/* Right-side Editorial Bio Microcopy */}
            <motion.aside
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden lg:block absolute right-10 xl:right-14 top-[42%] z-30 max-w-[195px]"
            >
              <p className="font-micro text-[10px] leading-[1.65] text-[#151816]/85">
                {PORTFOLIO_DATA.shortBio}
              </p>
            </motion.aside>
          </div>
        </div>
      </div>

      {/* Mobile Bio Caption below hero frame */}
      <div className="lg:hidden max-w-[1360px] mx-auto px-2 pt-4">
        <p className="font-micro text-[10px] leading-[1.7] text-[#4C524E] max-w-md">
          {PORTFOLIO_DATA.shortBio}
        </p>
      </div>
    </section>
  );
}
