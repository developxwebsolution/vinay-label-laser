import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import SeoHero from "@/components/seo/SeoHero";
import LocationIntro from "@/components/seo/LocationIntro";
import Applications from "@/components/seo/Applications";
import RelatedProducts from "@/components/seo/RelatedProducts";
import RelatedLocations from "@/components/seo/RelatedLocations";
import LocalFaq from "@/components/seo/LocalFaq";
import QuoteCTA from "@/components/seo/QuoteCTA";
import { localityProducts, getLocalityProduct } from "@/data/localityProducts";
import { getCityBySlug, indexableCities } from "@/data/locations";
import { getCategoryBySlug, getRelated } from "@/data/products";
import { site } from "@/data/site";

export function generateStaticParams() {
  return localityProducts.map((lp) => ({
    city: lp.citySlug,
    product: lp.productSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; product: string }>;
}): Promise<Metadata> {
  const { city, product } = await params;
  const combo = getLocalityProduct(city, product);
  if (!combo) return {};
  return {
    title: combo.title,
    description: combo.description,
    alternates: { canonical: `/locations/${city}/${product}` },
    openGraph: { title: combo.title, description: combo.description },
  };
}

export default async function CityProductPage({
  params,
}: {
  params: Promise<{ city: string; product: string }>;
}) {
  const { city: citySlug, product: productSlug } = await params;
  const combo = getLocalityProduct(citySlug, productSlug);
  const city = getCityBySlug(citySlug);
  const product = getCategoryBySlug(productSlug);

  // Only serve pages that were deliberately curated for real search intent —
  // never fall back to generating a generic version on the fly.
  if (!combo || !city || !city.indexable || !product) notFound();

  const related = getRelated(productSlug, 3);
  const otherCities = indexableCities
    .filter((c) => c.slug !== citySlug)
    .slice(0, 4)
    .map((c) => ({ label: c.name, href: `/locations/${c.slug}` }));

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: city.name, href: `/locations/${city.slug}` },
          { label: product.name },
        ]}
      />
      <SeoHero eyebrow={`${product.group} in ${city.name}`} h1={combo.h1} lead={combo.description} />
      <LocationIntro paragraphs={combo.intro} note={combo.whyLocal} />
      <Applications title={`${product.name} Applications`} items={product.applications} />
      <RelatedProducts title={`More Products for ${city.name}`} products={related} />
      <RelatedLocations
        title="Other Areas We Serve"
        links={otherCities}
      />
      <LocalFaq faqs={combo.faqs} />
      <QuoteCTA
        title={`Order ${product.name} in ${city.name}`}
        presetProduct={product.name}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: `${product.name} — ${city.name}`,
            description: combo.description,
            image: `${site.url}${product.image}`,
            brand: { "@type": "Brand", name: site.name },
          }),
        }}
      />
    </>
  );
}
