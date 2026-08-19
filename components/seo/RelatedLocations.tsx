import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function RelatedLocations({
  title = "Other Areas We Serve",
  links,
}: {
  title?: string;
  links: { label: string; href: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <section className="py-14 md:py-20 border-t border-[#E7E7E7]">
      <div className="container-xl">
        <h2 className="font-display text-2xl sm:text-3xl mb-8">{title}</h2>
        <div className="flex flex-wrap gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="btn-focus inline-flex items-center gap-1.5 text-sm px-4 py-2.5 border border-[#E7E7E7] hover:border-[#111111] transition-colors"
            >
              {l.label} <ArrowUpRight size={13} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
