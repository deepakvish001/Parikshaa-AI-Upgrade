import path from "node:path";

/** The most bytes a cover may have. Small here, so that it is easy to try. */
export const LIMIT = 1000;

/** The folder the covers are kept in. It is there before the server starts. */
export const folder = path.resolve("covers");
