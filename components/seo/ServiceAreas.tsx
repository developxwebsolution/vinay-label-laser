import { MapPin } from "lucide-react";

export default function ServiceAreas({ areas }: { areas: string[] }) {
  if (areas.length === 0) return null;
  return (
    <section className="py-14 md:py-20 border-t border-[#E7E7E7]">
      <div className="container-xl">
        <p className="eyebrow mb-3">Service Areas</p>
        <h2 className="font-display text-2xl sm:text-3xl mb-8">Where We Serve</h2>
        <div className="flex flex-wrap gap-3">
          {areas.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-1.5 text-sm px-4 py-2 border border-[#E7E7E7] text-[#262626]"
            >
              <MapPin size={13} className="text-[#C9A86A]" />
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
