import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/services",
    "/factory",
    "/production-process",
    "/quality-control",
    "/sample-policy",
    "/womens-sweater-manufacturer",
    "/mens-knitwear-manufacturer",
    "/cardigan-manufacturer",
    "/custom-beanie-manufacturer",
    "/knitwear-accessories-manufacturer",
    "/materials",
    "/faq",
    "/team",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${siteConfig.url}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
