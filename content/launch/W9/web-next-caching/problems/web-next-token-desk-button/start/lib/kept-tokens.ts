import { unstable_cache } from "next/cache";
import { listTokens } from "./tokens";

// Many screens show the tokens, so they are kept for all, for an hour at most. The tag is "tokens".
export const readTokens = unstable_cache(listTokens, ["tokens"], { tags: ["tokens"], revalidate: 3600 });
