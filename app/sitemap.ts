import type { MetadataRoute } from "next";
import { productCategories } from "@/data/products";
import { services } from "@/data/services";
import { indexableCities } from "@/data/locations";
import { indexableStates } from "@/data/states";
import { localityProducts } from "@/data/localityProducts";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/services",
    "/locations",
    "/locations/states",
    "/gallery",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes = productCategories.map((p) => ({
    url: `${site.url}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Only indexable cities/states/combos enter the sitemap — thin or
  // not-yet-justified location pages are deliberately excluded.
  const cityRoutes = indexableCities.map((c) => ({
    url: `${site.url}/locations/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: c.tier === "primary" ? 0.75 : 0.65,
  }));

  const stateRoutes = indexableStates.map((s) => ({
    url: `${site.url}/locations/states/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const cityProductRoutes = localityProducts
    .filter((lp) => indexableCities.some((c) => c.slug === lp.citySlug))
    .map((lp) => ({
      url: `${site.url}/locations/${lp.citySlug}/${lp.productSlug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...serviceRoutes,
    ...cityRoutes,
    ...stateRoutes,
    ...cityProductRoutes,
  ];
}
