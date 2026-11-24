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
      className="w-full pt-8 pb-20 sm:pt-12 sm:pb-28 px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-[1280px] mx-auto border-t border-[#DCD8CE] pt-16 sm:pt-24">
        <span className="font-micro text-[10px] text-[#C4552D] block mb-4">
          05 — GET IN TOUCH
        </span>

        {/* Original Editorial CTA Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display-editorial text-[#16325B] text-6xl sm:text-8xl lg:text-[124px]"
            >
              LET&apos;S WORK
              <br />
              TOGETHER
            </motion.h2>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-5">
            <p className="text-sm leading-relaxed text-[#454A54] max-w-[300px] lg:text-right">
              Open for full-stack architecture, computer vision systems, and select product collaborations.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                id="contact-open-form-btn"
                onClick={() => setFormOpen((prev) => !prev)}
                className="pill-outline px-7 py-3.5 cursor-pointer"
              >
                <span>{formOpen ? "CLOSE FORM" : "SEND A MESSAGE"}</span>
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
                className="font-micro text-[10px] px-4 py-3.5 rounded-full border border-[#DCD8CE] text-[#555B66] hover:text-[#16325B] hover:border-[#16325B] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#16325B]" />
                    <span className="text-[#16325B]">COPIED EMAIL</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{PORTFOLIO_DATA.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Editorial Contact Form (Formspree preserved) */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="mt-12 bg-[#F0EDE6] border border-[#DCD8CE] rounded-[6px] p-6 sm:p-10 md:p-12 max-w-3xl">
                <div className="mb-6">
                  <h3 className="font-display-editorial text-3xl text-[#16325B]">
                    START A CONVERSATION
                  </h3>
                  <p className="font-micro text-[10px] text-[#555B66] mt-1">
                    DIRECTLY DELIVERED TO {PORTFOLIO_DATA.email}
                  </p>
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
                        className="block font-micro text-[10px] text-[#16181D] mb-2"
                      >
                        YOUR NAME
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        className="w-full bg-[#FAF9F6] border border-[#DCD8CE] px-4 py-3 text-sm text-[#16181D] placeholder:text-[#8E9490] focus:outline-none focus:border-[#16325B] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-micro text-[10px] text-[#16181D] mb-2"
                      >
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="alex@company.com"
                        className="w-full bg-[#FAF9F6] border border-[#DCD8CE] px-4 py-3 text-sm text-[#16181D] placeholder:text-[#8E9490] focus:outline-none focus:border-[#16325B] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-micro text-[10px] text-[#16181D] mb-2"
                    >
                      PROJECT BRIEF / MESSAGE
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell me about your timeline, goals, and tech stack..."
                      className="w-full bg-[#FAF9F6] border border-[#DCD8CE] px-4 py-3 text-sm text-[#16181D] placeholder:text-[#8E9490] focus:outline-none focus:border-[#16325B] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="inline-flex items-center gap-2.5 bg-[#16325B] hover:bg-[#0F2342] text-white font-micro text-[11px] px-7 py-3.5 rounded-full transition-colors cursor-pointer"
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
    </section>
  );
}
