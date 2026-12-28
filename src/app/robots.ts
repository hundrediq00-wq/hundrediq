import type { MetadataRoute } from "next";
import { address } from "@/content/address";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${address}/sitemap.xml`,
  };
}
