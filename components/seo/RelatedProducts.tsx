import ProductCard from "@/components/ProductCard";
import type { ProductCategory } from "@/data/products";

export default function RelatedProducts({
  title = "Related Products",
  products,
}: {
  title?: string;
  products: ProductCategory[];
}) {
  if (products.length === 0) return null;
  return (
    <section className="py-14 md:py-20 border-t border-[#E7E7E7] bg-[#FFFFFF]">
      <div className="container-xl">
        <h2 className="font-display text-2xl sm:text-3xl mb-10">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <ProductCard product={product} index={i} key={product.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
