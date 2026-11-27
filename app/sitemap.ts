import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "confidentialitate/", "cookies/"].map((p, i) => ({ url: `${SITE_URL}/${p}`, changeFrequency: "monthly", priority: i ? 0.3 : 1 }));
}
