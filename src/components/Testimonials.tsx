import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);
  const items = PORTFOLIO_DATA.testimonials;

  const visiblePair = [
    items[startIndex % items.length],
    items[(startIndex + 1) % items.length],
  ];

  const handlePrev = () =>
    setStartIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () =>
    setStartIndex((prev) => (prev + 1) % items.length);

  return (
    <section
      id="testimonials"
      className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-[1280px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="font-display-editorial text-center text-[#0E6642] text-5xl sm:text-7xl lg:text-[92px] mb-14 sm:mb-18"
        >
          WHAT PEOPLE SAY ABOUT ME
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {visiblePair.map((item) => (
            <motion.article
              key={`${item.id}-${startIndex}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
            >
              {/* Warm Stone Portrait Monogram Card with Circular Glass Ring like Reference */}
              <div className="sm:col-span-5">
                <div className="relative aspect-square bg-[#ECEAE1] overflow-hidden flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="w-36 h-36 rounded-full border-[14px] border-white/55 flex items-center justify-center"
                  >
                    <span className="font-display-editorial text-5xl text-[#0E6642]">
                      {item.initials}
                    </span>
                  </div>
                  <span className="absolute bottom-3 left-3 font-micro text-[9px] text-[#4C524E]">
                    VERIFIED COLLABORATOR
                  </span>
                </div>
              </div>

              {/* Editorial Quote & Attribution */}
              <div className="sm:col-span-7 flex flex-col justify-between h-full py-1">
                <p className="font-micro text-[10px] sm:text-[11px] leading-[1.75] text-[#151816]/85 mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div>
                  <h3 className="font-display-editorial text-xl sm:text-2xl text-[#151816]">
                    {item.name}
                  </h3>
                  <p className="font-micro text-[9px] sm:text-[10px] text-[#4C524E] mt-1">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Minimal Carousel Controls */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <button
            type="button"
            id="testimonials-prev-btn"
            aria-label="Previous testimonial"
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-[#D9D6CA] flex items-center justify-center text-[#151816] hover:bg-[#0E6642] hover:border-[#0E6642] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="font-micro text-[10px] text-[#4C524E] px-2">
            0{(startIndex % items.length) + 1} / 0{items.length}
          </span>
          <button
            type="button"
            id="testimonials-next-btn"
            aria-label="Next testimonial"
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-[#D9D6CA] flex items-center justify-center text-[#151816] hover:bg-[#0E6642] hover:border-[#0E6642] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
