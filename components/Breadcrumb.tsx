import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";

export type Crumb = { label: string; href?: string };

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${site.url}${item.href}` } : {}),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="pt-[100px] md:pt-[120px]">
      <div className="container-xl">
        <ol className="flex items-center flex-wrap gap-1.5 text-xs text-[#6B6B6B]">
          {items.map((item, i) => (
            <li key={item.label} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight size={12} />}
              {item.href ? (
                <Link href={item.href} className="btn-focus hover:text-[#111111] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#111111]">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </nav>
  );
}
