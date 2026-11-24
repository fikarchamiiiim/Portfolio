import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "../constants";

export default function Workstation() {
  const { images, captions } = PORTFOLIO_DATA.workstation;

  return (
    <section
      id="workstation"
      className="w-full px-3 sm:px-5 md:px-8 py-6 sm:py-10"
    >
      <div className="max-w-[1360px] mx-auto bg-[#F0EDE6] border border-[#E2DED5] rounded-[6px] px-6 sm:px-10 md:px-14 py-14 sm:py-20">
        {/* Clean Top Editorial Header inside Warm Stone Frame */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DCD8CE] mb-10 sm:mb-12">
          <div>
            <span className="font-micro text-[10px] text-[#C4552D] block mb-2">
              03 — DAILY ENVIRONMENT
            </span>
            <h2 className="font-display-editorial text-[#16325B] text-6xl sm:text-8xl lg:text-[104px]">
              WORKSTATION
            </h2>
          </div>
          <p className="text-sm text-[#454A54] max-w-sm leading-relaxed">
            {captions.bottomCenter}
          </p>
        </div>

        {/* Clean 4-Photo Editorial Lookbook Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7">
          {/* Top-Left Wide Desk Setup */}
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-7"
          >
            <div className="aspect-[16/10] bg-white rounded-[4px] overflow-hidden shadow-xs">
              <img
                src={images.topRight}
                alt="Minimalist developer desk setup"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <figcaption className="font-micro text-[10px] leading-[1.65] text-[#555B66] mt-3 max-w-md">
              {captions.topRight}
            </figcaption>
          </motion.figure>

          {/* Top-Right Laptop Workflow */}
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-5"
          >
            <div className="aspect-[4/3.6] bg-white rounded-[4px] overflow-hidden shadow-xs">
              <img
                src={images.topLeft}
                alt="Developer laptop coding workflow"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <figcaption className="font-micro text-[10px] leading-[1.65] text-[#555B66] mt-3">
              {captions.topLeft}
            </figcaption>
          </motion.figure>

          {/* Bottom-Left Dual Monitor */}
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5"
          >
            <div className="aspect-[4/3] bg-white rounded-[4px] overflow-hidden shadow-xs">
              <img
                src={images.bottomLeft}
                alt="Ultrawide monitor and tablet workstation"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <figcaption className="font-micro text-[10px] text-[#555B66] mt-3">
              MULTI-DISPLAY TELEMETRY &amp; CODE REVIEW
            </figcaption>
          </motion.figure>

          {/* Bottom-Right Everyday Gear */}
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-7"
          >
            <div className="aspect-[16/9.5] bg-white rounded-[4px] overflow-hidden shadow-xs">
              <img
                src={images.bottomRight}
                alt="Minimalist developer everyday carry gear"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <figcaption className="font-micro text-[10px] text-[#555B66] mt-3">
              EVERYDAY HARDWARE &amp; FIELD ESSENTIALS
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
