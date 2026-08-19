"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { homeServices } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 border-t border-[#E7E7E7]">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading eyebrow="Services" title="Precision Beyond Labels" />
          <Link
            href="/services"
            className="btn-focus inline-flex items-center gap-1 text-sm font-medium border-b border-[#111111] pb-0.5 self-start"
          >
            View all services <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-14 border-t border-l border-[#E7E7E7]">
          {homeServices.map((s, i) => {
            const content = (
              <>
                <span className="eyebrow text-[#C9A86A]">{`0${i + 1}`}</span>
                <h3 className="font-display text-xl mt-3">{s.title}</h3>
                <p className="text-sm text-[#6B6B6B] mt-3 leading-relaxed">
                  {s.description}
                </p>
              </>
            );
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="border-r border-b border-[#E7E7E7] p-8 group hover:bg-[#FFFFFF] transition-colors"
              >
                {s.slug ? (
                  <Link href={`/services/${s.slug}`} className="btn-focus block">
                    {content}
                  </Link>
                ) : (
                  content
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
