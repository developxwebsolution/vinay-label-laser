import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeading from "@/components/SectionHeading";
import QuoteCTA from "@/components/seo/QuoteCTA";
import { services } from "@/data/services";
import { getCategoryBySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Laser cutting, laser engraving, custom label manufacturing and custom tag manufacturing services from Vinay Label & Laser, Delhi.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <section className="pt-10 pb-8">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Services"
            title="Precision Beyond Labels"
            description="Beyond our product range, we offer these as standalone manufacturing and finishing services — each built around your own artwork, material and process."
          />
        </div>
      </section>

      <section className="py-14 border-t border-[#E7E7E7]">
        <div className="container-xl grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service) => {
            const refProduct = getCategoryBySlug(service.relatedProductSlugs[0]);
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="btn-focus group border border-[#E7E7E7] bg-[#FFFFFF] flex flex-col"
              >
                {refProduct && (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-[#E7E7E7]">
                    <Image
                      src={refProduct.image}
                      alt={service.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                )}
                <div className="p-7 flex-1 flex flex-col">
                  <h2 className="font-display text-2xl">{service.name}</h2>
                  <p className="text-sm text-[#6B6B6B] mt-3 leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium mt-5">
                    Learn more <ArrowUpRight size={14} className="text-[#C9A86A]" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <QuoteCTA title="Have a Service in Mind?" />
    </>
  );
}
