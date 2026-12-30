import type { MetadataRoute } from "next";

const BASE_URL = "https://kodix.co.in";

const locales = ["en", "ta"];

const pages = [
  "",
  "/products",
  "/ecommerce",
  "/hotel-booking",
  "/ai-chatbot",
  "/chatbot",
  "/services/website-design-development",
  "/services/web-application-development",
  "/services/ecommerce-solutions",
  "/services/lead-generation",
  "/services/digital-transformation",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${BASE_URL}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : page === "/products" ? 0.9 : 0.8,

      alternates: {
        languages: {
          en: `${BASE_URL}/en${page}`,
          ta: `${BASE_URL}/ta${page}`,
        },
      },
    }))
  );
}