import type { MetadataRoute } from "next";
import { listCamps } from "@/lib/camps";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const camps = await listCamps();
  return [];
}
