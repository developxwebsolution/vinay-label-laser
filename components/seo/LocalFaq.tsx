"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

export default function LocalFaq({
  faqs,
}: {
  faqs: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="py-14 md:py-20 border-t border-[#E7E7E7]">
      <div className="container-xl max-w-2xl">
        <p className="eyebrow mb-3">FAQs</p>
        <h2 className="font-display text-2xl sm:text-3xl mb-8">
          Common Questions
        </h2>
        <div className="border-t border-[#E7E7E7]">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="border-b border-[#E7E7E7]">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="btn-focus w-full flex items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-medium text-[#111111]">{faq.q}</span>
                <Plus
                  size={18}
                  className={`shrink-0 text-[#C9A86A] transition-transform duration-300 ${
                    open === i ? "rotate-45" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-[#6B6B6B] leading-relaxed pb-5">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </section>
  );
}
