import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import SeoHero from "@/components/seo/SeoHero";
import LocationIntro from "@/components/seo/LocationIntro";
import RelatedProducts from "@/components/seo/RelatedProducts";
import RelatedLocations from "@/components/seo/RelatedLocations";
import LocalFaq from "@/components/seo/LocalFaq";
import QuoteCTA from "@/components/seo/QuoteCTA";
import { states, getStateBySlug } from "@/data/states";
import { getCityBySlug } from "@/data/locations";
import { productCategories } from "@/data/products";

export function generateStaticParams() {
  return states.filter((s) => s.indexable).map((s) => ({ state: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);
  if (!state || !state.indexable) return {};
  return {
    title: state.title,
    description: state.description,
    alternates: { canonical: `/locations/states/${state.slug}` },
    openGraph: { title: state.title, description: state.description },
  };
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);
  if (!state || !state.indexable) notFound();

  const relatedProducts = state.relatedProductSlugs
    .map((s) => productCategories.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const cityLinks = state.citySlugs
    .map((slug) => getCityBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({ label: c.name, href: `/locations/${c.slug}` }));

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: "States", href: "/locations/states" },
          { label: state.name },
        ]}
      />
      <SeoHero eyebrow="State Coverage" h1={state.h1} lead={state.description} />
      <LocationIntro paragraphs={state.intro} />
      <RelatedLocations title={`Cities We Serve in ${state.name}`} links={cityLinks} />
      <RelatedProducts title="Popular Products" products={relatedProducts} />
      <LocalFaq faqs={state.faqs} />
      <QuoteCTA title={`Ready to Order From ${state.name}?`} />
    </>
  );
}
