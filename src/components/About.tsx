import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

export default function About() {
  const [showFullStack, setShowFullStack] = useState(false);

  return (
    <section id="about" className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-[1280px] mx-auto">
        {/* Giant Staggered Editorial Headline with Inline 3D Isometric Visual */}
        <div className="mb-14 sm:mb-20">
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-7">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="font-display-editorial text-[#0E6642] text-6xl sm:text-8xl lg:text-[106px] xl:text-[120px] shrink-0"
            >
              PASSIONATE
            </motion.h2>

            {/* Inline 3D Isometric Tech Cube */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="w-40 sm:w-48 h-24 sm:h-28 bg-[#F4F3EE] overflow-hidden shrink-0"
            >
              <img
                src={PORTFOLIO_DATA.aboutImages.inlineCube}
                alt="Isometric AI microchip architecture"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Right Microcopy */}
            <p className="font-micro text-[10px] sm:text-[11px] leading-[1.7] text-[#151816] max-w-[270px]">
              INNOVATION AND ENGINEERING. PASSIONATE ABOUT ARCHITECTURE,
              COMPUTER VISION, AND CREATING INTELLIGENT INTERACTIVE EXPERIENCES.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-2 sm:mt-3 lg:text-right"
          >
            <span className="font-display-editorial text-[#0E6642] text-6xl sm:text-8xl lg:text-[106px] xl:text-[120px]">
              ABOUT DEVELOPMENT
            </span>
          </motion.div>
        </div>

        {/* Lower Asymmetric 3-Column Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 items-center">
          {/* Left: Isometric AI Layers Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="md:col-span-3"
          >
            <div className="aspect-square w-full bg-[#F4F3EE] overflow-hidden">
              <img
                src={PORTFOLIO_DATA.aboutImages.leftLayers}
                alt="Modular full-stack and AI system layers"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Middle: Work Experience & Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="md:col-span-4 md:px-2"
          >
            <h3 className="font-display-editorial text-2xl sm:text-[26px] text-[#151816] mb-3">
              WORK EXPERIENCE
            </h3>
            <p className="font-micro text-[10px] sm:text-[11px] leading-[1.75] text-[#4C524E] mb-5">
              {PORTFOLIO_DATA.about.toUpperCase()}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PORTFOLIO_DATA.skills.slice(0, 8).map((skill) => (
                <span
                  key={skill}
                  className="font-micro text-[9px] px-2.5 py-1 bg-[#ECEAE1] text-[#151816] rounded-[2px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Tech Visual + Philosophy + View Full Stack Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center"
          >
            <div className="aspect-square w-full bg-[#F4F3EE] overflow-hidden">
              <img
                src={PORTFOLIO_DATA.aboutImages.rightCube}
                alt="Precision engineering core"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="flex flex-col items-start">
              <p className="font-micro text-[10px] sm:text-[11px] leading-[1.75] text-[#4C524E] mb-6">
                {PORTFOLIO_DATA.philosophy.toUpperCase()}
              </p>
              <button
                type="button"
                id="about-view-stack-btn"
                onClick={() => setShowFullStack((prev) => !prev)}
                className="pill-outline cursor-pointer"
              >
                <span>{showFullStack ? "HIDE STACK" : "VIEW ALL STACK"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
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
              <div className="mt-12 pt-10 border-t border-[#E2DFD5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PORTFOLIO_DATA.skillGroups.map((group) => (
                  <div key={group.label}>
                    <h4 className="font-display-editorial text-xl text-[#0E6642] mb-3">
                      {group.label}
                    </h4>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="font-micro text-[11px] text-[#151816] flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0E6642]" />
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
