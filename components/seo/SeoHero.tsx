"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useQuoteModal } from "@/components/QuoteModalContext";

export default function SeoHero({
  eyebrow,
  h1,
  lead,
}: {
  eyebrow: string;
  h1: string;
  lead: string;
}) {
  const { open } = useQuoteModal();
  return (
    <section className="pt-8 pb-14 md:pb-20">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.08]">
            {h1}
          </h1>
          <p className="text-[#6B6B6B] text-base sm:text-lg mt-5 leading-relaxed max-w-2xl">
            {lead}
          </p>
          <button
            onClick={() => open()}
            className="btn-focus mt-8 inline-flex items-center gap-2 bg-[#111111] text-[#F8F8F6] px-7 py-3.5 text-sm font-medium hover:bg-[#262626] transition-colors"
          >
            Get a Quote <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
