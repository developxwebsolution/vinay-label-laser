import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductCategory } from "@/data/products";

export default function ProductHighlights({
  title,
  products,
}: {
  title: string;
  products: ProductCategory[];
}) {
  if (products.length === 0) return null;
  return (
    <section className="py-14 md:py-20 border-t border-[#E7E7E7]">
      <div className="container-xl">
        <h2 className="font-display text-2xl sm:text-3xl">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="btn-focus group border border-[#E7E7E7] bg-[#FFFFFF] block"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E7E7E7]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-medium flex items-center gap-1">
                  {product.name}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-[#C9A86A]"
                  />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
