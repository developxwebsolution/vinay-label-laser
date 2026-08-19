"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { useQuoteModal } from "@/components/QuoteModalContext";
import { whatsappLink } from "@/lib/utils";

export default function QuoteCTA({
  title = "Ready to Discuss Your Requirement?",
  presetProduct,
}: {
  title?: string;
  presetProduct?: string;
}) {
  const { open } = useQuoteModal();
  return (
    <section className="py-16 md:py-20 border-t border-[#E7E7E7] bg-[#111111] text-[#F8F8F6]">
      <div className="container-xl text-center">
        <h2 className="font-display text-3xl sm:text-4xl max-w-2xl mx-auto leading-[1.1]">
          {title}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={() => open(presetProduct)}
            className="btn-focus inline-flex items-center gap-2 bg-[#C9A86A] text-[#111111] px-7 py-3.5 text-sm font-medium hover:bg-[#dabb85] transition-colors"
          >
            Get a Quote <ArrowRight size={16} />
          </button>
          <a
            href={whatsappLink(
              presetProduct
                ? `Hello Vinay Label & Laser, I would like to enquire about ${presetProduct}.`
                : undefined
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-focus inline-flex items-center gap-2 border border-[#3a3a3a] px-7 py-3.5 text-sm font-medium hover:border-[#C9A86A] transition-colors"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
