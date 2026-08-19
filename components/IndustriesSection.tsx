"use client";

import { motion } from "framer-motion";
import { industries } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function IndustriesSection() {
  return (
    <section id="applications" className="py-20 md:py-28 border-t border-[#E7E7E7]">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Applications"
          title="Made for Brands Across Industries"
        />
        <div className="flex flex-wrap gap-3 mt-12">
          {industries.map((industry, i) => (
            <motion.span
              key={industry}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="text-sm px-5 py-2.5 border border-[#E7E7E7] text-[#262626] hover:border-[#C9A86A] hover:text-[#111111] transition-colors"
            >
              {industry}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
