"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useQuoteModal } from "./QuoteModalContext";

export default function CTASection() {
  const { open } = useQuoteModal();
  return (
    <section className="py-24 md:py-32 border-t border-[#E7E7E7] bg-[#111111] text-[#F8F8F6]">
      <div className="container-xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow text-[#8a8a8a] mb-4">Ready When You Are</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-3xl mx-auto">
            Let&rsquo;s Put Your Brand on Every Piece.
          </h2>
          <button
            onClick={() => open()}
            className="btn-focus mt-10 inline-flex items-center gap-2 bg-[#C9A86A] text-[#111111] px-8 py-4 text-sm font-medium hover:bg-[#dabb85] transition-colors"
          >
            Get a Quote <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
