import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeading from "@/components/SectionHeading";
import TrustStats from "@/components/TrustStats";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProcessSection from "@/components/ProcessSection";
import CTASection from "@/components/CTASection";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Vinay Label & Laser is a Delhi-based label, garment tag and laser solutions manufacturer, established in 2019, shipping woven labels, tags and laser-cut branding pan-India.",
  alternates: { canonical: "/about" },
};

const capabilities = [
  "Label manufacturing",
  "Garment tags",
  "Woven labels",
  "Printed labels",
  "Laser solutions",
  "Custom orders",
  "Pan India shipping",
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="pt-10 pb-20 md:pb-28">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Vinay Label & Laser"
              title="Crafting the Details Behind Great Brands"
              description={`Vinay Label & Laser is a Delhi-based manufacturer of labels, garment tags and laser-cut branding products, established in ${site.established} and based in ${site.address.line2}, ${site.address.city}. We manufacture at a single facility and ship pan-India.`}
            />
            <p className="text-[#6B6B6B] leading-relaxed mt-6 max-w-lg">
              We work with clothing brands, garment manufacturers, boutique
              owners, apparel startups and export houses on the small details
              that make a product feel finished — a woven label sewn into a
              collar, a hang tag on a new collection, a laser-cut piece built
              to an exact shape. Every order is produced in-house and checked
              against the sample you approved, whether it&rsquo;s a short
              trial run or a full bulk production batch.
            </p>
            <p className="text-[#6B6B6B] leading-relaxed mt-4 max-w-lg">
              Delhi NCR clients are welcome to visit our facility and review
              samples in person. For everyone else across India — from
              Mumbai and Bangalore to Tirupur and Ludhiana — we handle sample
              approval by courier or photo and video review, then ship the
              finished order wherever you&rsquo;re based.
            </p>
            <div className="flex flex-wrap gap-2 mt-8">
              {capabilities.map((c) => (
                <span
                  key={c}
                  className="text-xs px-3.5 py-2 border border-[#E7E7E7] text-[#262626]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 relative aspect-[4/3] border border-[#E7E7E7] overflow-hidden">
            <Image
              src="/images/about-hero.svg"
              alt="Inside the Vinay Label & Laser production floor"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <TrustStats />
      <WhyChooseUs />
      <ProcessSection />
      <CTASection />
    </>
  );
}
