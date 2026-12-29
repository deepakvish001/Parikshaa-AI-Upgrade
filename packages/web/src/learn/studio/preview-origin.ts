const elsewhere = (import.meta.env as Record<string, string | undefined>)["VITE_STUDIO_PREVIEW_ORIGIN"];
/**
 * Where the pages that run a learner's code are served: this site (`""`), or the domain of its own that `VITE_STUDIO_PREVIEW_ORIGIN`
 * names (the server's `STUDIO_PREVIEW_ORIGIN` must name the same, or this site's policy refuses the frame). Studio's
 * preview (frame.ts) and a notebook's Python (notebook/kernel.ts).
 */
export const previewOrigin = (origin: string | undefined = elsewhere): string => (origin === undefined || origin === "" ? "" : new URL(origin).origin);
