import type { MetadataRoute } from "next";
import { address } from "@/content/address";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: address }];
}
