"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function ProcessSection() {
  return (
    <section className="py-20 md:py-28 border-t border-[#E7E7E7] bg-[#FFFFFF]">
      <div className="container-xl">
        <SectionHeading eyebrow="How It Works" title="From Enquiry to Delivery" align="center" />

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">
          <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-[#E7E7E7]" />
          {processSteps.map((step, i) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative"
            >
              <div className="w-12 h-12 rounded-full bg-[#F8F8F6] border border-[#111111] flex items-center justify-center font-mono text-sm relative z-10">
                {step.index}
              </div>
              <h3 className="font-display text-lg mt-5">{step.title}</h3>
              <p className="text-sm text-[#6B6B6B] mt-2 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
