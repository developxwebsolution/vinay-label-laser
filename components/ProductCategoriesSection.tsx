import { productCategories } from "@/data/products";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";

export default function ProductCategoriesSection() {
  const featured = productCategories.slice(0, 9);
  return (
    <section id="products" className="py-20 md:py-28">
      <div className="container-xl">
        <SectionHeading
          eyebrow="What We Make"
          title="Everything Your Brand Needs to Stand Out"
          description="From woven labels to custom tags and precision laser work, we create branding details that make products feel complete."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {featured.map((product, i) => (
            <ProductCard product={product} index={i} key={product.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
