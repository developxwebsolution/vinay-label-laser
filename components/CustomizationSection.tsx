"use client";

import { motion } from "framer-motion";
import { useQuoteModal } from "./QuoteModalContext";

const options = [
  "Custom dimensions",
  "Custom colours",
  "Custom shapes",
  "Custom branding",
  "Custom artwork",
  "Custom materials",
  "Custom finishing",
  "Bulk production",
];

const stages = ["Design", "Production", "Finished Product"];

export default function CustomizationSection() {
  const { open } = useQuoteModal();
  return (
    <section className="py-20 md:py-28 border-t border-[#E7E7E7]">
      <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <p className="eyebrow mb-3">Customization</p>
          <h2 className="font-display text-3xl sm:text-4xl leading-[1.1]">
            Your Design. <br />
            <span className="italic text-[#C9A86A]">Our Precision.</span>
          </h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 mt-8">
            {options.map((o) => (
              <li key={o} className="text-sm text-[#262626] flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#C9A86A] shrink-0" />
                {o}
              </li>
            ))}
          </ul>
          <button
            onClick={() => open()}
            className="btn-focus mt-9 text-sm font-medium border border-[#111111] px-6 py-3 hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
          >
            Discuss Your Requirement
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="border border-[#E7E7E7] bg-[#FFFFFF] p-8 sm:p-10">
            <div className="grid grid-cols-3 gap-4">
              {stages.map((stage, i) => (
                <motion.div
                  key={stage}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center"
                >
                  <div
                    className="w-full aspect-square border flex items-center justify-center text-2xl font-display"
                    style={{
                      borderColor: i === 2 ? "#C9A86A" : "#E7E7E7",
                      background: i === 0 ? "#F8F8F6" : i === 1 ? "#262626" : "#111111",
                      color: i === 0 ? "#111111" : "#F8F8F6",
                    }}
                  >
                    {i === 0 ? "Aa" : i === 1 ? "⚙" : "✓"}
                  </div>
                  <p className="eyebrow mt-3">{stage}</p>
                </motion.div>
              ))}
            </div>
            <div className="hairline mt-8" />
            <p className="text-sm text-[#6B6B6B] mt-6 leading-relaxed">
              Every custom order moves through the same three stages — from
              your artwork and reference, through production on our floor, to
              a finished piece that matches what was approved.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
