/** Letters of a learner's code that one part of their download holds, the newest of it: a download is put together in memory. */
export const PART_CHARS = 10_000_000;

/** A column of text or JSON while what is newer than it, and itself, come to no more than that; null past it, its row still there. */
export const newestText = (column: string, order: string, chars = PART_CHARS): string =>
  `CASE WHEN sum(length(${column}::text)) OVER (ORDER BY ${order} ROWS UNBOUNDED PRECEDING) <= ${chars} THEN ${column} END`;
