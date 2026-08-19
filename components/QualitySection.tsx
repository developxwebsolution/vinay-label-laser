"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const points = [
  "Clean edges",
  "Sharp details",
  "Consistent production",
  "Professional finishing",
  "Brand accuracy",
  "Attention to detail",
];

export default function QualitySection() {
  return (
    <section className="py-20 md:py-28 border-t border-[#E7E7E7]">
      <div className="container-xl grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/3] lg:aspect-auto border border-[#E7E7E7] overflow-hidden"
        >
          <Image
            src="/images/quality-1.svg"
            alt="Close-up manufacturing detail of a woven label"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        <div className="border border-[#E7E7E7] lg:border-l-0 p-8 sm:p-12 flex flex-col justify-center bg-[#FFFFFF]">
          <p className="eyebrow mb-3">Quality</p>
          <h2 className="font-display text-3xl sm:text-4xl leading-[1.1]">
            Built Around Quality
          </h2>
          <p className="text-[#6B6B6B] mt-4 leading-relaxed">
            Every piece that leaves our floor is checked against the same
            standard — the one that made the sample you approved.
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 mt-8">
            {points.map((p) => (
              <li key={p} className="text-sm text-[#262626] flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#C9A86A] shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
