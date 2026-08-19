"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { galleryCategories } from "@/data/site";
import { cn } from "@/lib/utils";

export default function GalleryGrid() {
  const [active, setActive] = useState<(typeof galleryCategories)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items =
    active === "All"
      ? galleryItems
      : galleryItems.filter((i) => i.category === active);

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((v) => (v! > 0 ? v! - 1 : items.length - 1));
      if (e.key === "ArrowRight") setLightbox((v) => (v! < items.length - 1 ? v! + 1 : 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, items.length]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "btn-focus text-sm px-4 py-2 border transition-colors",
              active === cat
                ? "bg-[#111111] text-[#F8F8F6] border-[#111111]"
                : "border-[#E7E7E7] text-[#262626] hover:border-[#111111]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-10"
      >
        <AnimatePresence>
          {items.map((item, i) => (
            <motion.button
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={() => setLightbox(i)}
              className="btn-focus relative aspect-square overflow-hidden border border-[#E7E7E7] group text-left"
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-[#111111]/20 transition-colors" />
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-[#111111]/95 flex flex-col items-center justify-center gap-4 p-4 sm:p-6"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="btn-focus absolute top-4 right-4 sm:top-6 sm:right-6 text-[#F8F8F6] p-2"
            >
              <X size={26} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((v) => (v! > 0 ? v! - 1 : items.length - 1));
              }}
              aria-label="Previous image"
              className="btn-focus absolute left-1 sm:left-6 top-1/2 -translate-y-1/2 text-[#F8F8F6] p-2"
            >
              <ChevronLeft size={26} className="sm:w-8 sm:h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md sm:max-w-lg aspect-square mx-auto"
              style={{ maxWidth: "min(90vw, 32rem)" }}
            >
              <Image
                src={items[lightbox].image}
                alt={items[lightbox].caption}
                fill
                className="object-cover"
              />
            </motion.div>
            <p className="text-center text-[#F8F8F6] text-sm px-12">
              {items[lightbox].caption}
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((v) => (v! < items.length - 1 ? v! + 1 : 0));
              }}
              aria-label="Next image"
              className="btn-focus absolute right-1 sm:right-6 top-1/2 -translate-y-1/2 text-[#F8F8F6] p-2"
            >
              <ChevronRight size={26} className="sm:w-8 sm:h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
