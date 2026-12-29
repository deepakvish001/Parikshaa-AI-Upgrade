## Count on your fingers

Most page bugs are off by one, and nobody finds them by staring. Take five books, two on a page, and write down for each page what must be skipped: 0, 2, 4. That is `(page - 1) * size`, for the first page too. The old code had a special case for page 1. When a rule needs an exception for the very first value, the rule is usually wrong, and the exception only hides it where people look first.

The number of pages is the same exercise. Five books make three pages, six make three as well. Round up. "Divide and add one" gives the right answer for five, and an empty fourth page for six.

## Equal is not in order

"Order by price" says nothing about two books that both cost 60. The database may give them in any order, and in another order next time: after a cleanup, with a new index, on a second server. Each page is a query of its own, cut out of its own order. So a book can fall between two pages, or stand on both.

Add something that is different for every row, such as the `id`, as the last thing to sort by. Then there is only one right order. Sorting the page once more in your own code comes too late: which books are on it was already decided.

## Count what you show

The list searched in title and writer, the count only in the title. Somebody added the writer to one query and forgot the other. Write the condition once and use it in both, and the next change cannot split them.

## Text from people

A phone adds a capital letter and a space. Bring both sides to one form before you compare them: the text that was typed, and the text in the table. Doing it to one side only makes it worse than before.

`%` and `_` are a small language of their own inside LIKE. The `?` in the query keeps the text from becoming SQL, but it does not take these signs their meaning. Put an escape sign before each of them, and before the escape sign itself. Do all three in one go: one after the other, a later step escapes what an earlier one has just added.
