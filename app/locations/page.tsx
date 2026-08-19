import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeading from "@/components/SectionHeading";
import QuoteCTA from "@/components/seo/QuoteCTA";
import { indexableCities } from "@/data/locations";
import { indexableStates } from "@/data/states";

export const metadata: Metadata = {
  title: "Locations We Serve",
  description:
    "Vinay Label & Laser manufactures in Uttam Nagar, Delhi, and ships pan-India — from Delhi NCR to Mumbai, Bangalore, Chennai, Tirupur, Ludhiana and beyond.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  const primary = indexableCities.filter((c) => c.tier === "primary");
  const secondary = indexableCities.filter((c) => c.tier === "secondary");
  const national = indexableCities.filter((c) => c.tier === "national");

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Locations" }]} />
      <section className="pt-10 pb-8">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Where We Work"
            title="Made in Delhi. Shipped Pan India."
            description="We manufacture at our own facility in Uttam Nagar, Delhi, and ship orders across India — from Delhi NCR to major garment and textile hubs like Mumbai, Bangalore, Tirupur and Ludhiana. We don't operate branches outside Delhi; every order is produced at our home facility and shipped by courier, with sample approval handled in person for Delhi clients and remotely for everyone else."
          />
        </div>
      </section>

      <section className="py-14 border-t border-[#E7E7E7]">
        <div className="container-xl">
          <p className="eyebrow mb-6">Home Base — In-Person Sample Review</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {primary.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="btn-focus group border border-[#E7E7E7] bg-[#FFFFFF] p-7 flex flex-col"
              >
                <MapPin size={18} className="text-[#C9A86A]" />
                <h2 className="font-display text-2xl mt-4">{city.name}</h2>
                <p className="text-sm text-[#6B6B6B] mt-2 leading-relaxed flex-1">
                  {city.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium mt-5">
                  View details <ArrowUpRight size={14} className="text-[#C9A86A]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 border-t border-[#E7E7E7] bg-[#FFFFFF]">
        <div className="container-xl">
          <p className="eyebrow mb-6">Delhi NCR — Faster Turnaround</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {secondary.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="btn-focus group border border-[#E7E7E7] bg-[#F8F8F6] p-6 flex flex-col"
              >
                <h2 className="font-display text-xl">{city.name}</h2>
                <p className="text-xs text-[#6B6B6B] mt-1">{city.state}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium mt-5">
                  View details <ArrowUpRight size={14} className="text-[#C9A86A]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 border-t border-[#E7E7E7]">
        <div className="container-xl">
          <p className="eyebrow mb-6">Pan India — Shipped by Courier</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {national.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="btn-focus group border border-[#E7E7E7] bg-[#FFFFFF] p-5 flex flex-col"
              >
                <h2 className="font-display text-lg">{city.name}</h2>
                <p className="text-xs text-[#6B6B6B] mt-1">{city.state}</p>
                <span className="inline-flex items-center gap-1 text-xs font-medium mt-4">
                  View <ArrowUpRight size={12} className="text-[#C9A86A]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 border-t border-[#E7E7E7] bg-[#FFFFFF]">
        <div className="container-xl">
          <p className="eyebrow mb-6">Browse by State</p>
          <div className="flex flex-wrap gap-3">
            {indexableStates.map((state) => (
              <Link
                key={state.slug}
                href={`/locations/states/${state.slug}`}
                className="btn-focus inline-flex items-center gap-1.5 text-sm px-4 py-2.5 border border-[#E7E7E7] hover:border-[#111111] transition-colors"
              >
                {state.name} <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}
