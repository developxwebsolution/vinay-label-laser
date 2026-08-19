"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useQuoteModal } from "./QuoteModalContext";
import { productCategories } from "@/data/products";
import { whatsappLink } from "@/lib/utils";

export default function QuoteModal() {
  const { isOpen, close, presetProduct } = useQuoteModal();
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => {
        setSubmitted(false);
        setStatus("idle");
        setErrorMessage(null);
      }, 300);
      return () => clearTimeout(t);
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("idle");
      setSubmitted(true);
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or contact us directly."
      );
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-sm"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Request a quote"
            className="relative w-full sm:max-w-lg bg-[#F8F8F6] border border-[#E7E7E7] sm:rounded-sm max-h-[90vh] overflow-y-auto"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between px-6 sm:px-8 pt-6 sm:pt-8">
              <div>
                <p className="eyebrow">Get a Quote</p>
                <h3 className="font-display text-2xl sm:text-3xl mt-1">
                  Send Enquiry
                </h3>
              </div>
              <button
                onClick={close}
                aria-label="Close"
                className="btn-focus p-2 -mr-2 text-[#6B6B6B] hover:text-[#111111] transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            <div className="px-6 sm:px-8 py-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 flex flex-col items-center text-center gap-3"
                >
                  <CheckCircle2 className="text-[#C9A86A]" size={40} />
                  <h4 className="font-display text-xl">Enquiry Received</h4>
                  <p className="text-[#6B6B6B] text-sm max-w-xs">
                    Thank you. Our team will get back to you shortly on the
                    contact details provided.
                  </p>
                  <button
                    onClick={close}
                    className="btn-focus mt-4 text-sm font-medium border border-[#111111] px-5 py-2.5 hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot field — hidden from real visitors */}
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />
                  <input type="hidden" name="source_page" value={pathname} />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Name" name="name" required />
                    <Field label="Phone" name="phone" type="tel" required />
                  </div>
                  <Field label="Email" name="email" type="email" />
                  <div>
                    <label className="text-xs text-[#6B6B6B] mb-1.5 block">
                      Product
                    </label>
                    <select
                      name="product"
                      defaultValue={presetProduct || ""}
                      className="w-full bg-transparent border border-[#E7E7E7] px-3.5 py-2.5 text-sm focus:border-[#111111] outline-none transition-colors"
                    >
                      <option value="">Select a product</option>
                      {productCategories.map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Field label="Quantity" name="quantity" />
                  <div>
                    <label className="text-xs text-[#6B6B6B] mb-1.5 block">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      className="w-full bg-transparent border border-[#E7E7E7] px-3.5 py-2.5 text-sm focus:border-[#111111] outline-none transition-colors resize-none"
                    />
                  </div>

                  {status === "error" && errorMessage && (
                    <div className="flex items-start gap-2 text-sm text-[#b3453a] bg-[#fdf2f1] border border-[#f0d4d1] px-3.5 py-2.5">
                      <AlertCircle size={15} className="shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-focus w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#111111] text-[#F8F8F6] text-sm font-medium py-3 hover:bg-[#262626] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      "Send Enquiry"
                    )}
                  </button>
                  <a
                    href={whatsappLink(
                      presetProduct
                        ? `Hello Vinay Label & Laser, I would like to enquire about ${presetProduct}.`
                        : undefined
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-focus block text-center text-sm font-medium py-3 border border-[#E7E7E7] hover:border-[#111111] transition-colors"
                  >
                    Or enquire on WhatsApp instead
                  </a>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs text-[#6B6B6B] mb-1.5 block">
        {label} {required && <span className="text-[#C9A86A]">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border border-[#E7E7E7] px-3.5 py-2.5 text-sm focus:border-[#111111] outline-none transition-colors"
      />
    </div>
  );
}
