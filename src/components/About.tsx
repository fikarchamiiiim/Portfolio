import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

export default function About() {
  const [showFullStack, setShowFullStack] = useState(false);

  return (
    <section
      id="about"
      className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 border-t border-[#DCD8CE]"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Clean Editorial Two-Line Statement */}
        <div className="mb-14 sm:mb-20">
          <span className="font-micro text-[10px] text-[#C4552D] block mb-3">
            02 — ABOUT &amp; CRAFT
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="font-display-editorial text-[#16325B] text-6xl sm:text-8xl lg:text-[110px]"
          >
            CRAFTING INTELLIGENT
            <br />
            SYSTEMS &amp; INTERFACES
          </motion.h2>
        </div>

        {/* Clean 12-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Single Crisp Framed Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/3.4] w-full bg-[#F0EDE6] rounded-[4px] overflow-hidden border border-[#E2DED5]">
              <img
                src={PORTFOLIO_DATA.aboutImages.leftLayers}
                alt="Modular full-stack and AI system layers"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <p className="font-micro text-[10px] text-[#555B66] mt-3">
              ARCHITECTURE · COMPUTER VISION · PRODUCTION SYSTEMS
            </p>
          </motion.div>

          {/* Right: Editorial Bio, Philosophy & Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-8 border-b border-[#DCD8CE]">
              <div>
                <h3 className="font-display-editorial text-2xl sm:text-[28px] text-[#16181D] mb-3">
                  EXPERIENCE
                </h3>
                <p className="text-sm leading-[1.75] text-[#454A54]">
                  {PORTFOLIO_DATA.about}
                </p>
              </div>
              <div>
                <h3 className="font-display-editorial text-2xl sm:text-[28px] text-[#16181D] mb-3">
                  APPROACH
                </h3>
                <p className="text-sm leading-[1.75] text-[#454A54]">
                  {PORTFOLIO_DATA.philosophy}
                </p>
              </div>
            </div>

            {/* Core Stack Chips + Expandable Full Matrix */}
            <div className="pt-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <span className="font-micro text-[10px] text-[#555B66]">
                  CORE TECHNOLOGIES
                </span>
                <button
                  type="button"
                  id="about-view-stack-btn"
                  onClick={() => setShowFullStack((prev) => !prev)}
                  className="pill-outline cursor-pointer"
                >
                  <span>{showFullStack ? "HIDE MATRIX" : "FULL STACK MATRIX"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.skills.slice(0, 10).map((skill) => (
                  <span
                    key={skill}
                    className="font-micro text-[10px] px-3 py-1.5 bg-[#F0EDE6] text-[#16181D] rounded-[2px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Expandable Categorized Tech Stack Matrix */}
        <AnimatePresence>
          {showFullStack && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="mt-12 pt-10 border-t border-[#DCD8CE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PORTFOLIO_DATA.skillGroups.map((group) => (
                  <div key={group.label}>
                    <h4 className="font-display-editorial text-2xl text-[#16325B] mb-3">
                      {group.label}
                    </h4>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="font-micro text-[11px] text-[#16181D] flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C4552D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
