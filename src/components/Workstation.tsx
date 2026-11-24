import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "../constants";

export default function Workstation() {
  const { images, captions } = PORTFOLIO_DATA.workstation;

  return (
    <section
      id="workstation"
      className="w-full px-3 sm:px-5 md:px-8 py-6 sm:py-10"
    >
      <div className="relative max-w-[1360px] mx-auto bg-[#ECEAE1] rounded-[4px] overflow-hidden px-6 sm:px-10 md:px-14 py-14 sm:py-20">
        {/* Subtle sweeping translucent ribbon arc like the reference */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 620"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full z-20"
          preserveAspectRatio="none"
        >
          <path
            d="M -60 440 C 260 220, 740 190, 1260 360"
            stroke="rgba(255,255,255,0.44)"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <path
            d="M -80 540 C 310 380, 790 360, 1280 510"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="26"
            strokeLinecap="round"
          />
        </svg>

        {/* Top Row: Caption + Top-Left Photo + Caption + Top-Right Photo */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 items-start mb-4 lg:mb-0">
          <div className="lg:col-span-3 pt-2">
            <p className="font-micro text-[10px] leading-[1.7] text-[#151816]/85 max-w-[210px]">
              {captions.topLeft}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-3"
          >
            <div className="aspect-[4/3] bg-white overflow-hidden shadow-sm">
              <img
                src={images.topLeft}
                alt="Developer laptop coding workflow"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-3 pt-2 lg:pl-4">
            <p className="font-micro text-[10px] leading-[1.7] text-[#151816]/85 max-w-[220px]">
              {captions.topRight}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="aspect-[4/3] bg-white overflow-hidden shadow-sm">
              <img
                src={images.topRight}
                alt="Minimalist developer desk setup"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>

        {/* Center Towering WORKSTATION Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center my-6 sm:my-4 lg:-my-8 select-none"
        >
          <h2 className="font-display-editorial text-[#0E6642] text-[15vw] sm:text-[13vw] lg:text-[156px] xl:text-[178px] leading-[0.88]">
            WORKSTATION
          </h2>
        </motion.div>

        {/* Bottom Row: Bottom-Left Dual Screen + Favorite Gears Caption + Bottom-Right Gear Flatlay */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 items-end mt-4 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <div className="aspect-[4/3] bg-white overflow-hidden shadow-sm">
              <img
                src={images.bottomLeft}
                alt="Ultrawide monitor and tablet workstation"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-4 lg:px-6 pb-2">
            <h3 className="font-display-editorial text-2xl sm:text-[26px] text-[#151816] mb-2">
              FAVORITE GEARS
            </h3>
            <p className="font-micro text-[10px] leading-[1.7] text-[#151816]/85 max-w-[260px]">
              {captions.bottomCenter}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <div className="aspect-[4/3] bg-white overflow-hidden shadow-sm">
              <img
                src={images.bottomRight}
                alt="Minimalist developer everyday carry gear"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
