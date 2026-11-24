import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Check, Copy, Send, X } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

export default function Contact() {
  const [formOpen, setFormOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="w-full pt-12 pb-20 sm:pt-16 sm:pb-28 px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Giant Staggered Editorial CTA matching Dribbble reference */}
        <div className="border-t border-[#E5E3DA] pt-16 sm:pt-24">
          {/* Row 1: HAVE AN IDEA? + small uppercase blurb */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="font-display-editorial text-[#0E6642] text-6xl sm:text-8xl lg:text-[116px]"
            >
              HAVE AN IDEA?
            </motion.h2>

            <p className="font-micro text-[10px] sm:text-[11px] leading-[1.7] text-[#151816]/85 max-w-[260px]">
              I UNDERSTAND THAT YOU MIGHT BE BUSY, BUT ANY PROJECT, AI SYSTEM,
              OR COLLABORATION INQUIRY WOULD BE GREATLY APPRECIATED.
            </p>
          </div>

          {/* Row 2: SEND ME A REQUEST pill + TELL ME ABOUT IT */}
          <div className="mt-6 sm:mt-4 flex flex-col-reverse md:flex-row md:items-center md:justify-end gap-6 md:gap-10">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                id="contact-open-form-btn"
                onClick={() => setFormOpen((prev) => !prev)}
                className="pill-outline px-8 py-4 cursor-pointer"
              >
                <span>{formOpen ? "CLOSE FORM" : "SEND ME A REQUEST"}</span>
                {formOpen ? (
                  <X className="w-3.5 h-3.5" />
                ) : (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                id="contact-copy-email-btn"
                onClick={handleCopyEmail}
                className="font-micro text-[10px] px-4 py-3.5 rounded-full border border-[#D9D6CA] text-[#4C524E] hover:text-[#0E6642] hover:border-[#0E6642] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0E6642]" />
                    <span className="text-[#0E6642]">COPIED EMAIL</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{PORTFOLIO_DATA.email}</span>
                  </>
                )}
              </button>
            </div>

            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display-editorial text-[#0E6642] text-6xl sm:text-8xl lg:text-[116px]"
            >
              TELL ME ABOUT IT
            </motion.span>
          </div>

          {/* Expandable Interactive Contact Form (Preserves user's Formspree endpoint) */}
          <AnimatePresence>
            {formOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden"
              >
                <div className="mt-12 bg-[#ECEAE1] rounded-[4px] p-6 sm:p-10 md:p-12 max-w-3xl mx-auto">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-display-editorial text-3xl text-[#0E6642]">
                        START A CONVERSATION
                      </h3>
                      <p className="font-micro text-[10px] text-[#4C524E] mt-1">
                        DIRECTLY DELIVERED TO {PORTFOLIO_DATA.email}
                      </p>
                    </div>
                  </div>

                  <form
                    action={PORTFOLIO_DATA.formspreeEndpoint}
                    method="POST"
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-micro text-[10px] text-[#151816] mb-2"
                        >
                          YOUR NAME
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Alex Morgan"
                          className="w-full bg-white border border-[#D9D6CA] px-4 py-3 text-sm text-[#151816] placeholder:text-[#8E9490] focus:outline-none focus:border-[#0E6642] transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-micro text-[10px] text-[#151816] mb-2"
                        >
                          EMAIL ADDRESS
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="alex@company.com"
                          className="w-full bg-white border border-[#D9D6CA] px-4 py-3 text-sm text-[#151816] placeholder:text-[#8E9490] focus:outline-none focus:border-[#0E6642] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-micro text-[10px] text-[#151816] mb-2"
                      >
                        PROJECT BRIEF / MESSAGE
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell me about your timeline, goals, and tech stack..."
                        className="w-full bg-white border border-[#D9D6CA] px-4 py-3 text-sm text-[#151816] placeholder:text-[#8E9490] focus:outline-none focus:border-[#0E6642] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      id="contact-submit-btn"
                      className="inline-flex items-center gap-2.5 bg-[#0E6642] hover:bg-[#094D31] text-white font-micro text-[11px] px-7 py-3.5 rounded-full transition-colors cursor-pointer"
                    >
                      <span>SEND MESSAGE</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
