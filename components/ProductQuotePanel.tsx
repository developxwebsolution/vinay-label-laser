"use client";

import { MessageCircle, ArrowRight } from "lucide-react";
import { useQuoteModal } from "./QuoteModalContext";
import { whatsappLink } from "@/lib/utils";

export default function ProductQuotePanel({ productName }: { productName: string }) {
  const { open } = useQuoteModal();

  return (
    <div className="border border-[#E7E7E7] bg-[#FFFFFF] p-6 sm:p-7">
      <p className="eyebrow mb-2">Interested in this product?</p>
      <h3 className="font-display text-xl">Request a Quotation</h3>
      <p className="text-sm text-[#6B6B6B] mt-2 leading-relaxed">
        Share your quantity and any reference artwork — we&rsquo;ll get back
        to you with pricing and lead time.
      </p>
      <div className="flex flex-col gap-3 mt-6">
        <button
          onClick={() => open(productName)}
          className="btn-focus w-full inline-flex items-center justify-center gap-2 bg-[#111111] text-[#F8F8F6] py-3.5 text-sm font-medium hover:bg-[#262626] transition-colors"
        >
          Get Quote <ArrowRight size={16} />
        </button>
        <a
          href={whatsappLink(
            `Hello Vinay Label & Laser, I would like to enquire about ${productName}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-focus w-full inline-flex items-center justify-center gap-2 border border-[#E7E7E7] py-3.5 text-sm font-medium hover:border-[#111111] transition-colors"
        >
          <MessageCircle size={16} /> Enquire on WhatsApp
        </a>
      </div>
    </div>
  );
}
