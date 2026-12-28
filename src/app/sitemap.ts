import type { MetadataRoute } from "next";
import { address } from "@/content/address";
import { servicePages } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: address }, ...servicePages.map(({ path }) => ({ url: address + path }))];
}
