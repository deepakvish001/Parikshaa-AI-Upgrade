import type { MetadataRoute } from "next";
import { listCamps, SITE } from "@/lib/camps";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const camps = await listCamps();
  return [
    { url: `${SITE}/` },
    ...camps.map((camp) => ({ url: `${SITE}/camps/${camp.slug}`, lastModified: camp.changed })),
  ];
}
