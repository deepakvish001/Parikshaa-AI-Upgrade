## Problem

**Return the second page of the catalogue: books 5 to 8 in order of title, then sticker number.**

## Understand The Problem

A page is a slice of one long sorted list. We need the order, the number of rows to skip and the number to keep.

For page 2 with 4 books on a page, we skip 4 and keep 4. In general, page `p` skips `(p - 1) * 4` rows.

> **Note:** Paging needs a total order. If two rows can swap places, one book may show on both pages and another on neither.

## Coming Up With The Solution

Suppose the library owns five copies of one physics book, and they sit around the end of page 1. **Why this example?** Their titles are equal, so sorting by `title` does not say which copy is fourth and which is fifth.

The sticker number is unique, so `ORDER BY title, book_id` gives every book exactly one place.

Then `LIMIT 4 OFFSET 4` skips the first four places and keeps the next four. If the list is shorter, we just get what is left, maybe nothing. We need no special check.

## Writing The Solution

Sort by both columns, then add the slice at the end of the query.

[[code-tabs]]

## Testing / Reflection

The sample has 7 books, so page 2 has only three: Numbers, Ocean and Rivers.

**Time complexity:** without an index the database sorts while keeping the first 8 rows, about `O(n log 8)`. With an index on (`title`, `book_id`) it walks past 4 entries and reads 4. A large `OFFSET` still walks past all skipped rows.

**Common mistakes:** merging copies of a title, leaving out the `LIMIT` of 4, breaking ties in the wrong direction, or leaving the tie-break to chance.
