import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import SeoHero from "@/components/seo/SeoHero";
import LocationIntro from "@/components/seo/LocationIntro";
import ServiceAreas from "@/components/seo/ServiceAreas";
import RelatedProducts from "@/components/seo/RelatedProducts";
import RelatedLocations from "@/components/seo/RelatedLocations";
import LocalFaq from "@/components/seo/LocalFaq";
import QuoteCTA from "@/components/seo/QuoteCTA";
import { cities, getCityBySlug, indexableCities } from "@/data/locations";
import { productCategories } from "@/data/products";
import { getLocalityProductsForCity } from "@/data/localityProducts";
import { site } from "@/data/site";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return cities.filter((c) => c.indexable).map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city || !city.indexable) return {};
  return {
    title: city.title,
    description: city.description,
    alternates: { canonical: `/locations/${city.slug}` },
    openGraph: { title: city.title, description: city.description },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city || !city.indexable) notFound();

  const relatedProducts = city.relatedProductSlugs
    .map((s) => productCategories.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const localityPages = getLocalityProductsForCity(city.slug);

  const otherCities = indexableCities
    .filter((c) => c.slug !== city.slug)
    .slice(0, 5)
    .map((c) => ({ label: c.name, href: `/locations/${c.slug}` }));

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: city.name },
        ]}
      />
      <SeoHero eyebrow="Serving This Area" h1={city.h1} lead={city.description} />
      <LocationIntro paragraphs={city.intro} note={city.focus} />

      {localityPages.length > 0 && (
        <section className="py-14 border-t border-[#E7E7E7]">
          <div className="container-xl">
            <h2 className="font-display text-2xl sm:text-3xl mb-8">
              Product Guides for {city.name}
            </h2>
            <div className="flex flex-wrap gap-3">
              {localityPages.map((lp) => (
                <Link
                  key={lp.productSlug}
                  href={`/locations/${city.slug}/${lp.productSlug}`}
                  className="btn-focus inline-flex items-center gap-1.5 text-sm px-4 py-2.5 border border-[#E7E7E7] hover:border-[#111111] transition-colors"
                >
                  {lp.h1} <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceAreas areas={city.serviceAreas} />
      <RelatedProducts title="Popular Products" products={relatedProducts} />
      <RelatedLocations links={otherCities} />
      <LocalFaq faqs={city.faqs} />
      <QuoteCTA title={`Ready to Order in ${city.name}?`} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: site.name,
            areaServed: city.name,
            address: {
              "@type": "PostalAddress",
              streetAddress: `${site.address.line1}, ${site.address.line2}`,
              addressLocality: site.address.city,
              postalCode: site.address.pincode,
              addressCountry: "IN",
            },
          }),
        }}
      />
    </>
  );
}
