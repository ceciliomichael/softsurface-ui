import type { MetadataRoute } from "next";
import { documents } from "../content/manifest";
import { playgroundPages } from "../content/routes";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_DOCS_URL?.replace(/\/+$/, "");
  // Do not publish invented canonical domains for local builds.
  if (!origin) return [];
  return [
    "/",
    ...documents.map((page) => page.path),
    ...playgroundPages.map((page) => page.path),
  ].map((path) => ({ url: origin + path }));
}
