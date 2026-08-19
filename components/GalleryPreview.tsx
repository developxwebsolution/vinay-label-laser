"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import SectionHeading from "./SectionHeading";

export default function GalleryPreview() {
  const items = galleryItems.slice(0, 6);
  return (
    <section className="py-20 md:py-28 border-t border-[#E7E7E7]">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading eyebrow="Gallery" title="Production &amp; Finished Work" />
          <Link
            href="/gallery"
            className="btn-focus inline-flex items-center gap-1 text-sm font-medium border-b border-[#111111] pb-0.5 self-start"
          >
            View full gallery <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-14">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="relative overflow-hidden border border-[#E7E7E7] group aspect-square"
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
