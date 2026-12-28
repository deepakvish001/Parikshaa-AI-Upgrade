import { unstable_cache } from "next/cache";
import { readHeadlines } from "@/lib/headlines";

export const HEADLINES = "headlines";

/** The same for every reader: read once, and kept until somebody publishes. Nothing of a reader belongs in here. */
export const getHeadlines = unstable_cache(async () => readHeadlines(), ["top-headlines"], { tags: [HEADLINES] });
