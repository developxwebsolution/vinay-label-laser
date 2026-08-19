import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeading from "@/components/SectionHeading";
import QuoteCTA from "@/components/seo/QuoteCTA";
import { indexableStates } from "@/data/states";

export const metadata: Metadata = {
  title: "Service Areas by State",
  description:
    "Vinay Label & Laser's manufacturing and service coverage across Delhi, Haryana and Uttar Pradesh (NCR).",
  alternates: { canonical: "/locations/states" },
};

export default function StatesIndexPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: "States" },
        ]}
      />
      <section className="pt-10 pb-8">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Service Areas"
            title="Coverage by State"
            description="We manufacture only in Delhi and serve a realistic radius around it — the NCR portions of Haryana and Uttar Pradesh. We haven't listed states beyond that, since a small Uttam Nagar-based workshop can't genuinely service them."
          />
        </div>
      </section>

      <section className="py-14 border-t border-[#E7E7E7]">
        <div className="container-xl grid grid-cols-1 sm:grid-cols-3 gap-6">
          {indexableStates.map((state) => (
            <Link
              key={state.slug}
              href={`/locations/states/${state.slug}`}
              className="btn-focus group border border-[#E7E7E7] bg-[#FFFFFF] p-7 flex flex-col"
            >
              <h2 className="font-display text-2xl">{state.name}</h2>
              <p className="text-sm text-[#6B6B6B] mt-2 leading-relaxed flex-1">
                {state.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium mt-5">
                View details <ArrowUpRight size={14} className="text-[#C9A86A]" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}
