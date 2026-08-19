"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { trustIndicators } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

export default function Hero() {
  const { open } = useQuoteModal();

  return (
    <section className="relative pt-[140px] pb-16 md:pt-[168px] md:pb-24 overflow-hidden">
      <div className="container-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <p className="eyebrow mb-5">Made in Delhi &middot; Shipped Pan India</p>
            <h1 className="font-display text-[2.6rem] leading-[1.05] sm:text-6xl md:text-[4.2rem] md:leading-[1.02] text-[#111111]">
              Labels That <br className="hidden sm:block" />
              Define Your{" "}
              <span className="italic text-[#C9A86A]">Brand.</span>
            </h1>
            <p className="text-[#6B6B6B] text-base sm:text-lg mt-6 max-w-lg leading-relaxed">
              Premium woven labels, garment tags, printed labels and precision
              laser solutions crafted for brands that care about every
              detail.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-9">
              <button
                onClick={() => open()}
                className="btn-focus inline-flex items-center gap-2 bg-[#111111] text-[#F8F8F6] px-7 py-3.5 text-sm font-medium hover:bg-[#262626] transition-colors"
              >
                Get a Quote <ArrowRight size={16} />
              </button>
              <Link
                href="/products"
                className="btn-focus inline-flex items-center gap-2 border border-[#111111] px-7 py-3.5 text-sm font-medium hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
              >
                Explore Products
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 mt-12">
              {trustIndicators.map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A86A]" />
                  <span className="text-sm text-[#262626]">{t}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] border border-[#E7E7E7] bg-[#FFFFFF] overflow-hidden">
              <Image
                src="/images/hero-main.svg"
                alt="Close-up of a premium woven garment label"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="hidden lg:block absolute -bottom-10 -left-10 w-40 aspect-[4/3] border border-[#E7E7E7] bg-[#F8F8F6] overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]"
            >
              <Image
                src="/images/hero-secondary-1.svg"
                alt="Laser-cut branding detail"
                fill
                className="object-cover"
                sizes="160px"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
