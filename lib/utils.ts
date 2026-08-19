import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function whatsappLink(message?: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999";
  const text =
    message ||
    "Hello Vinay Label & Laser, I would like to enquire about your products.";
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function telLink() {
  return `tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || "+919999999999"}`;
}
