"use client";

import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/utils";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="btn-focus fixed bottom-6 right-6 z-40 grid place-items-center w-14 h-14 rounded-full bg-[#111111] text-[#F8F8F6] shadow-lg hover:bg-[#262626] transition-colors"
    >
      <span className="absolute inset-0 rounded-full bg-[#C9A86A]/40 animate-ping" />
      <MessageCircle size={24} className="relative" />
    </a>
  );
}
