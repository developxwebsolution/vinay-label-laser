"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials, site } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 border-t border-[#E7E7E7] bg-[#FFFFFF]">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <SectionHeading eyebrow="Testimonials" title="What Brands Say" />
          <div className="flex items-center gap-4">
            <div>
              <p className="font-display text-3xl">{site.rating.toFixed(1)}</p>
              <div className="flex gap-0.5 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="#C9A86A" stroke="#C9A86A" />
                ))}
              </div>
            </div>
            <div className="text-sm text-[#6B6B6B]">
              {site.ratingCount} Ratings
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-14">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.context}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.1 }}
              className="border border-[#E7E7E7] p-8"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={13} fill="#C9A86A" stroke="#C9A86A" />
                ))}
              </div>
              <p className="font-display text-lg italic leading-relaxed text-[#262626]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="text-xs text-[#6B6B6B] mt-4">{t.context}</p>
            </motion.div>
          ))}
        </div>
        <p className="text-xs text-[#6B6B6B] mt-8">
          Customer feedback sourced from public business listings.
        </p>
      </div>
    </section>
  );
}
