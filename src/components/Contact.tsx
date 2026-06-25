import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_CONFIG } from "../config/portfolio";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Branding",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate premium submit transition
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "Branding", message: "" });
    }, 4000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 md:px-12 bg-transparent overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute bottom-[-10%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-blue-900/5 dark:bg-blue-900/5 light:bg-blue-300/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[20%] right-[-5%] w-[35vw] h-[35vw] rounded-full bg-amber-500/[0.01] dark:bg-amber-500/[0.01] light:bg-amber-500/[0.03] blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-10"
        >
          <div className="w-8 h-[1px] bg-gold" />
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase text-gold">
            GET IN TOUCH
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: CTA & Info */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-heading text-4xl sm:text-5xl font-extrabold uppercase leading-[1.05] tracking-tight text-text-theme mb-6"
              >
                LET'S CREATE SOMETHING <span className="font-serif-italic text-gold italic lowercase">extraordinary</span> TOGETHER.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-body text-text-muted leading-relaxed tracking-wide mb-8"
              >
                Have a project in mind, a partnership inquiry, or just want to chat about futuristic design? Drop a message. I usually respond within 24 hours.
              </motion.p>
            </div>

            {/* Direct contact details */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6 border-t border-card-border pt-8"
            >
              <div>
                <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase block mb-1">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                  className="text-sm font-semibold tracking-wider text-text-theme hover:text-gold transition-colors duration-300"
                >
                  {PORTFOLIO_CONFIG.contact.email}
                </a>
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase block mb-1">
                  OFFICE LOCATION
                </span>
                <span className="text-sm font-semibold tracking-wider text-text-theme/90">
                  {PORTFOLIO_CONFIG.contact.location}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Immersive form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-6 p-8 md:p-10 glass-card rounded-2xl relative overflow-hidden"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-3 h-3 rounded-full bg-gold"
                  />
                </div>
                <h3 className="font-heading text-2xl font-bold uppercase text-text-theme mb-2">
                  TRANSMISSION RECEIVED
                </h3>
                <p className="font-body text-text-muted text-sm max-w-xs leading-relaxed">
                  Thank you. Your message has been sent to {PORTFOLIO_CONFIG.personal.firstName} {PORTFOLIO_CONFIG.personal.lastName}. Talk soon.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[9px] font-mono tracking-widest text-text-muted uppercase">
                      YOUR NAME
                    </label>
                    <input
                      required
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="px-4 py-3 bg-input-bg border border-card-border focus:border-gold/55 rounded-lg text-sm text-text-theme placeholder-text-theme/30 outline-none transition-colors duration-300"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[9px] font-mono tracking-widest text-text-muted uppercase">
                      EMAIL ADDRESS
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@example.com"
                      className="px-4 py-3 bg-input-bg border border-card-border focus:border-gold/55 rounded-lg text-sm text-text-theme placeholder-text-theme/30 outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                {/* Subject Selector */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-[9px] font-mono tracking-widest text-text-muted uppercase">
                    PROJECT INTEREST
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="px-4 py-3 bg-input-bg border border-card-border focus:border-gold/55 rounded-lg text-sm text-text-theme outline-none transition-colors duration-300"
                  >
                    <option value="Branding">Branding & Art Direction</option>
                    <option value="Mobile">Mobile Application Design</option>
                    <option value="UX/UI">UX/UI & Web App Design</option>
                    <option value="Web">Immersive Web Design</option>
                    <option value="Illustration">Custom Visual Illustrations</option>
                  </select>
                </div>

                {/* Message Input */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[9px] font-mono tracking-widest text-text-muted uppercase">
                    MESSAGE / PROJECT DETAILS
                  </label>
                  <textarea
                    required
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Tell me about your brand goals..."
                    className="px-4 py-3 bg-input-bg border border-card-border focus:border-gold/55 rounded-lg text-sm text-text-theme placeholder-text-theme/30 outline-none resize-none transition-colors duration-300"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-text-theme text-bg-theme hover:bg-gold hover:text-black font-semibold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] interactive-hover"
                >
                  <span>SEND MESSAGE</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Footer info panel */}
        <div className="mt-24 pt-8 border-t border-card-border flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-[10px] font-mono tracking-widest text-text-muted">
            © {new Date().getFullYear()} {PORTFOLIO_CONFIG.personal.firstName} {PORTFOLIO_CONFIG.personal.lastName} DESIGN STUDIO. ALL RIGHTS RESERVED.
          </span>
          <div className="flex gap-6">
            {PORTFOLIO_CONFIG.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] font-bold uppercase tracking-wider text-text-muted hover:text-text-theme transition-colors flex items-center gap-1 group"
              >
                {social.name}
                <ArrowUpRight className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
