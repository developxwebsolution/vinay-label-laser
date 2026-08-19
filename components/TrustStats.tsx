"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { trustStats } from "@/data/site";

function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const numeric = parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const [display, setDisplay] = useState(isNaN(numeric) ? value : "0" + suffix);

  useEffect(() => {
    if (!inView || isNaN(numeric)) return;
    const isDecimal = value.includes(".");
    const duration = 900;
    const start = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numeric * eased;
      setDisplay(
        (isDecimal ? current.toFixed(1) : Math.round(current).toString()) +
          suffix
      );
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl">
      {display}
    </span>
  );
}

export default function TrustStats() {
  return (
    <section className="border-y border-[#E7E7E7]">
      <div className="container-xl grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 py-12">
        {trustStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center md:text-left md:border-l md:first:border-l-0 border-[#E7E7E7] md:pl-6 md:first:pl-0"
          >
            <StatValue value={stat.value} />
            <p className="text-xs sm:text-sm text-[#6B6B6B] mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
