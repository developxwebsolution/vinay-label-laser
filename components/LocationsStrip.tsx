import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { indexableCities } from "@/data/locations";

export default function LocationsStrip() {
  // A representative spread across NCR and national hubs — the full list
  // lives on /locations.
  const featured = indexableCities.filter((c) =>
    ["delhi", "noida", "mumbai", "bangalore", "chennai", "ahmedabad"].includes(c.slug)
  );

  return (
    <section id="locations" className="py-16 md:py-20 border-t border-[#E7E7E7] bg-[#FFFFFF]">
      <div className="container-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="eyebrow mb-2">Made in Delhi, Shipped Pan India</p>
          <h2 className="font-display text-2xl sm:text-3xl">Areas We Serve</h2>
          <p className="text-sm text-[#6B6B6B] mt-2 max-w-md">
            We manufacture at a single facility in Delhi and ship orders
            across the country — Delhi NCR clients also get the option of
            in-person sample review and pickup.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {featured.map((city) => (
            <Link
              key={city.slug}
              href={`/locations/${city.slug}`}
              className="btn-focus inline-flex items-center gap-1.5 text-sm px-4 py-2.5 border border-[#E7E7E7] hover:border-[#111111] transition-colors"
            >
              <MapPin size={13} className="text-[#C9A86A]" />
              {city.name}
            </Link>
          ))}
          <Link
            href="/locations"
            className="btn-focus inline-flex items-center gap-1.5 text-sm px-4 py-2.5 border border-[#111111] font-medium hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
          >
            All Locations <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
