"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { featuredProducts } from "@/data/products";
import SectionHeading from "./SectionHeading";

export default function FeaturedProducts() {
  return (
    <section className="py-20 md:py-28 bg-[#111111] text-[#F8F8F6]">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Production"
            title="A Closer Look at Our Work"
            className="[&_h2]:text-[#F8F8F6] [&_p]:text-[#a3a3a3]"
          />
          <Link
            href="/products"
            className="btn-focus text-sm font-medium text-[#F8F8F6] border-b border-[#C9A86A] pb-0.5 self-start md:self-auto"
          >
            View all products
          </Link>
        </div>
      </div>

      <div className="mt-12 overflow-x-auto scrollbar-none">
        <div className="flex gap-5 px-5 md:px-16 pb-4 w-max">
          {featuredProducts.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="w-[240px] sm:w-[280px] shrink-0"
            >
              <Link
                href={`/products/${p.categorySlug}`}
                className="btn-focus block relative aspect-[3/4] overflow-hidden border border-[#333333] bg-[#1a1a1a] group"
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                  sizes="280px"
                />
              </Link>
              <p className="text-sm mt-3 text-[#F8F8F6]">{p.name}</p>
              <p className="text-xs text-[#8a8a8a] mt-1">
                {p.priceNote || "Get Best Price"}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
