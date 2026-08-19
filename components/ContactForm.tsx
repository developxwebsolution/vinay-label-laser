"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Upload, AlertCircle, Loader2 } from "lucide-react";
import { productCategories } from "@/data/products";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const pathname = usePathname();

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
      setFileName(null);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or contact us directly."
      );
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-[#E7E7E7] bg-[#FFFFFF] p-12 flex flex-col items-center text-center gap-3"
      >
        <CheckCircle2 className="text-[#C9A86A]" size={44} />
        <h3 className="font-display text-2xl">Enquiry Received</h3>
        <p className="text-[#6B6B6B] text-sm max-w-sm">
          Thank you for reaching out. Our team will review your requirement
          and get back to you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn-focus mt-4 text-sm font-medium border border-[#111111] px-6 py-2.5 hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
        >
          Send Another Enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#E7E7E7] bg-[#FFFFFF] p-8 sm:p-10 space-y-5"
    >
      {/* Honeypot field — hidden from real visitors, bots tend to fill every field */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input type="hidden" name="source_page" value={pathname} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Name" name="name" required />
        <Field label="Company Name" name="company" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="text-xs text-[#6B6B6B] mb-1.5 block">Product</label>
          <select
            name="product"
            className="w-full bg-transparent border border-[#E7E7E7] px-3.5 py-3 text-sm focus:border-[#111111] outline-none transition-colors"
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
      </div>
      <div>
        <label className="text-xs text-[#6B6B6B] mb-1.5 block">Message</label>
        <textarea
          name="message"
          rows={4}
          className="w-full bg-transparent border border-[#E7E7E7] px-3.5 py-3 text-sm focus:border-[#111111] outline-none transition-colors resize-none"
        />
      </div>
      <div>
        <label className="text-xs text-[#6B6B6B] mb-1.5 block">Upload Design</label>
        <label className="btn-focus flex items-center gap-3 border border-dashed border-[#E7E7E7] px-4 py-4 text-sm text-[#6B6B6B] cursor-pointer hover:border-[#111111] transition-colors">
          <Upload size={16} />
          {fileName || "Click to attach reference artwork (max 8MB)"}
          <input
            type="file"
            name="design_file"
            className="hidden"
            onChange={(e) => setFileName(e.target.files?.[0]?.name || null)}
          />
        </label>
      </div>

      {status === "error" && errorMessage && (
        <div className="flex items-start gap-2 text-sm text-[#b3453a] bg-[#fdf2f1] border border-[#f0d4d1] px-4 py-3">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-focus w-full inline-flex items-center justify-center gap-2 bg-[#111111] text-[#F8F8F6] text-sm font-medium py-3.5 hover:bg-[#262626] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending...
          </>
        ) : (
          "Request a Quote"
        )}
      </button>
    </form>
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
        className="w-full bg-transparent border border-[#E7E7E7] px-3.5 py-3 text-sm focus:border-[#111111] outline-none transition-colors"
      />
    </div>
  );
}
