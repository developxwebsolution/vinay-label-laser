"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProductCategory } from "@/data/products";
import { useQuoteModal } from "./QuoteModalContext";

export default function ProductCard({
  product,
  index = 0,
}: {
  product: ProductCategory;
  index?: number;
}) {
  const { open } = useQuoteModal();

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: "easeOut" }}
      className="group border border-[#E7E7E7] bg-[#FFFFFF] flex flex-col"
    >
      <Link
        href={`/products/${product.slug}`}
        className="btn-focus block relative aspect-[4/3] overflow-hidden bg-[#F8F8F6] border-b border-[#E7E7E7]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <p className="eyebrow mb-1">{product.group}</p>
        <Link href={`/products/${product.slug}`} className="btn-focus">
          <h3 className="font-display text-xl">{product.name}</h3>
        </Link>
        <p className="text-sm text-[#6B6B6B] mt-2 leading-relaxed flex-1">
          {product.shortDescription}
        </p>
        <div className="flex items-center gap-4 mt-5 pt-5 border-t border-[#E7E7E7]">
          <Link
            href={`/products/${product.slug}`}
            className="btn-focus inline-flex items-center gap-1 text-sm font-medium hover:text-[#C9A86A] transition-colors"
          >
            View Product <ArrowUpRight size={14} />
          </Link>
          <button
            onClick={() => open(product.name)}
            className="btn-focus text-sm font-medium text-[#6B6B6B] hover:text-[#111111] transition-colors ml-auto"
          >
            Get Quote
          </button>
        </div>
      </div>
    </motion.div>
  );
}
