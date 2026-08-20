"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks } from "@/data/site";
import { megaMenu } from "@/data/products";
import { useQuoteModal } from "./QuoteModalContext";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open } = useQuoteModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled || megaOpen
            ? "bg-[#F8F8F6]/95 backdrop-blur border-b border-[#E7E7E7]"
            : "bg-transparent border-b border-transparent"
        )}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="container-xl flex items-center justify-between h-[76px]">
          <Link href="/" className="flex flex-col leading-none shrink-0 btn-focus">
            <span className="font-display text-xl tracking-tight">VINAY</span>
            <span className="eyebrow mt-0.5">Label &amp; Laser</span>
          </Link>

          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) =>
              link.label === "Products" ? (
                <div
                  key={link.label}
                  onMouseEnter={() => setMegaOpen(true)}
                  className="relative"
                >
                  <button
                    className="btn-focus flex items-center gap-1 text-sm font-medium text-[#111111] py-2"
                    aria-expanded={megaOpen}
                  >
                    Products
                    <ChevronDown
                      size={15}
                      className={cn(
                        "transition-transform duration-300",
                        megaOpen && "rotate-180"
                      )}
                    />
                  </button>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="btn-focus text-sm font-medium text-[#111111] py-2 hover:text-[#6B6B6B] transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => open()}
              className="btn-focus hidden sm:inline-flex items-center gap-1.5 text-sm font-medium bg-[#111111] text-[#F8F8F6] px-5 py-2.5 hover:bg-[#262626] transition-colors"
            >
              Get a Quote
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="btn-focus xl:hidden p-2 text-[#111111]"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="hidden xl:block border-t border-[#E7E7E7] bg-[#F8F8F6]"
            >
              <div className="container-xl grid grid-cols-3 gap-10 py-10">
                {megaMenu.map((section) => (
                  <div key={section.heading}>
                    <p className="eyebrow mb-4">{section.heading}</p>
                    <ul className="space-y-3">
                      {section.items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="btn-focus group flex items-center gap-1.5 text-[15px] text-[#262626] hover:text-[#111111] transition-colors"
                          >
                            {item.name}
                            <ArrowUpRight
                              size={14}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-[#C9A86A]"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu — rendered OUTSIDE <header> on purpose. <header> can get
          a `backdrop-blur` class (when scrolled or megaOpen), and
          backdrop-filter creates a new containing block for any
          position:fixed descendant in Chrome/Safari. That was pinning this
          fixed inset-0 overlay to the 76px header box instead of the
          viewport, breaking the toggle on mobile. Keeping it as a sibling
          avoids that entirely. */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] xl:hidden bg-[#F8F8F6]"
          >
            <div className="container-xl flex items-center justify-between h-[76px] border-b border-[#E7E7E7]">
              <span className="font-display text-xl">VINAY</span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="btn-focus p-2"
              >
                <X size={24} />
              </button>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } }}
              className="container-xl py-8 flex flex-col gap-1 overflow-y-auto h-[calc(100%-76px)]"
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.label}
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  initial="hidden"
                  animate="visible"
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="btn-focus block text-2xl font-display py-3 border-b border-[#E7E7E7]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  open();
                }}
                className="btn-focus mt-6 w-full bg-[#111111] text-[#F8F8F6] py-3.5 text-sm font-medium"
              >
                Get a Quote
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}