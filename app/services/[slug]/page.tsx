import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import SeoHero from "@/components/seo/SeoHero";
import LocationIntro from "@/components/seo/LocationIntro";
import Applications from "@/components/seo/Applications";
import OrderProcess from "@/components/seo/OrderProcess";
import RelatedProducts from "@/components/seo/RelatedProducts";
import LocalFaq from "@/components/seo/LocalFaq";
import QuoteCTA from "@/components/seo/QuoteCTA";
import { services, getServiceBySlug } from "@/data/services";
import { productCategories } from "@/data/products";
import { site } from "@/data/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | ${site.name}`,
      description: service.shortDescription,
    },
  };
}

// Approximate process steps derived from each service's whatItInvolves list,
// framed as an ordered engagement flow (distinct from the product-page copy).
const genericProcess = [
  { title: "Share Requirement", description: "Send your reference artwork, material preference and quantity." },
  { title: "Sample Approval", description: "We confirm the approach with a sample before full production." },
  { title: "Production", description: "Your order is produced in-house against the approved specification." },
  { title: "Delivery", description: "Finished work is packed and readied for pickup or dispatch." },
];

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProducts = service.relatedProductSlugs
    .map((s) => productCategories.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />
      <SeoHero
        eyebrow="Service"
        h1={service.name}
        lead={service.shortDescription}
      />
      <LocationIntro paragraphs={[service.intro]} />
      <Applications title="What's Involved" items={service.whatItInvolves} />
      <Applications title="Best Suited For" items={service.applications} />
      <OrderProcess steps={genericProcess} />
      <RelatedProducts title="Related Products" products={relatedProducts} />
      <LocalFaq faqs={service.faqs} />
      <QuoteCTA title={`Ready to Start a ${service.name} Order?`} presetProduct={service.name} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.shortDescription,
            provider: { "@type": "LocalBusiness", name: site.name },
            areaServed: "Delhi NCR",
          }),
        }}
      />
    </>
  );
}
