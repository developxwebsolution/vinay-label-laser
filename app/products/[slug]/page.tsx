import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ProductGallery from "@/components/ProductGallery";
import ProductQuotePanel from "@/components/ProductQuotePanel";
import ProductCard from "@/components/ProductCard";
import { getCategoryBySlug, getRelated, productCategories } from "@/data/products";
import { site } from "@/data/site";

export function generateStaticParams() {
  return productCategories.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getCategoryBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.shortDescription} Custom ${product.name.toLowerCase()} manufactured by Vinay Label & Laser, Delhi.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${site.name}`,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getCategoryBySlug(slug);
  if (!product) notFound();

  const related = getRelated(slug, 3);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <section className="pt-10 pb-20 md:pb-28">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <ProductGallery images={product.gallery} name={product.name} />
          </div>

          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">{product.group}</p>
            <h1 className="font-display text-3xl sm:text-4xl leading-[1.1]">
              {product.name}
            </h1>
            <p className="text-[#6B6B6B] mt-4 leading-relaxed">
              {product.description}
            </p>

            {product.material && (
              <div className="mt-8">
                <p className="eyebrow mb-2">Material</p>
                <p className="text-sm text-[#262626]">{product.material}</p>
              </div>
            )}

            <div className="mt-8">
              <p className="eyebrow mb-3">Available Customization</p>
              <div className="flex flex-wrap gap-2">
                {product.customization.map((c) => (
                  <span
                    key={c}
                    className="text-xs px-3 py-1.5 border border-[#E7E7E7] text-[#262626]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="eyebrow mb-3">Applications</p>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                {product.applications.map((a) => (
                  <li key={a} className="text-sm text-[#262626] flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#C9A86A] shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <p className="eyebrow mb-3">Why Choose This Product</p>
              <ul className="space-y-2">
                {product.whyChoose.map((w) => (
                  <li key={w} className="text-sm text-[#262626] flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#C9A86A] shrink-0 mt-2" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <ProductQuotePanel productName={product.name} />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="container-xl mt-20 pt-14 border-t border-[#E7E7E7]">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-display text-2xl sm:text-3xl">Related Products</h2>
              <Link
                href="/products"
                className="btn-focus inline-flex items-center gap-1 text-sm font-medium border-b border-[#111111] pb-0.5"
              >
                View all <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <ProductCard product={p} index={i} key={p.slug} />
              ))}
            </div>
          </div>
        )}
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.shortDescription,
            image: `${site.url}${product.image}`,
            brand: { "@type": "Brand", name: site.name },
          }),
        }}
      />
    </>
  );
}
