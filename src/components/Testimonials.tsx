import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "../constants";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DCD8CE] mb-12 sm:mb-14">
          <div>
            <span className="font-micro text-[10px] text-[#C4552D] block mb-2">
              04 — COLLABORATOR NOTES
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="font-display-editorial text-[#16325B] text-6xl sm:text-7xl lg:text-[92px]"
            >
              KIND WORDS
            </motion.h2>
          </div>
          <p className="font-micro text-[10px] text-[#555B66] max-w-[260px] md:text-right">
            FEEDBACK FROM ENGINEERING LEADS AND PRODUCT TEAMS.
          </p>
        </div>

        {/* Clean 3-Column Editorial Quote Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-0 lg:divide-x divide-[#DCD8CE]">
          {PORTFOLIO_DATA.testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-editorial-serif text-5xl text-[#C4552D] leading-none block mb-4"
                >
                  &ldquo;
                </span>
                <p className="text-sm sm:text-[15px] leading-[1.8] text-[#2A2E35] mb-8">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-5 border-t border-[#E6E2D9]">
                <div className="w-10 h-10 rounded-full bg-[#F0EDE6] border border-[#DCD8CE] flex items-center justify-center font-micro text-[11px] font-semibold text-[#16325B] shrink-0">
                  {item.initials}
                </div>
                <div>
                  <h3 className="font-display-editorial text-xl text-[#16181D]">
                    {item.name}
                  </h3>
                  <p className="font-micro text-[9px] text-[#555B66] mt-0.5">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
