import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { productCategories } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Woven labels, printed labels, satin labels, hang tags, garment tags, PVC tags, heat transfer labels and laser cutting & engraving from Vinay Label & Laser, Delhi.",
  alternates: { canonical: "/products" },
};

const groups = ["Labels", "Tags", "Laser"] as const;

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      <section className="pt-10 pb-8">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Full Range"
            title="Labels, Tags &amp; Laser Solutions"
            description="Browse our complete product range, organised by category. Every product can be customised to your dimensions, material and finish."
          />
        </div>
      </section>

      {groups.map((group) => {
        const items = productCategories.filter((p) => p.group === group);
        return (
          <section key={group} className="py-14 border-t border-[#E7E7E7]">
            <div className="container-xl">
              <p className="eyebrow mb-6">{group}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((product, i) => (
                  <ProductCard product={product} index={i} key={product.slug} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
