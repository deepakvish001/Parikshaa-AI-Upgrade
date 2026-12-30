## Two questions, one order

A cache answers two questions: where is this book, and who leaves next? A hash map answers the first in one step. For the second you need the order of use. The map of your language already keeps the order in which things were put in, so on every use take the book out and put it back. It now stands last, and the first in line is the one nobody asked for.

Without that step you still have a cache, but it throws out the *oldest* book. That may be the one the whole class is asking for.

Age is another matter. A book has an end from the day it came, and use does not move it. If use did, a popular book would never be read again, and its shelf could be wrong for a month.

## A crowd is one question

The book is missing, and twenty people ask at once. Each looks into the cache, finds nothing, and goes to the catalogue. The cache was right for all of them and helped none. This happens exactly when it hurts: the most popular book ends, and the crowd falls on the slowest part.

So remember the *readings under way*, not only the books. The first one starts it and leaves a promise, or a future in Python. The others wait on the same one. A single lock around everything would also give one reading, but then a request for another book stands in the same line.

## What does not go in

A failure is about the catalogue, not about the book. If you keep it, one bad second becomes a bad minute. The reading leaves the list whether it went well or not. Somebody may also add a missing book one second later, so "no such book" is asked again.

## The old book that comes back

Clear the book after the change is written, not before. Even then one hole stays. A reading began before the change, holds the old book, and puts it into the cache after you cleared it. The change must therefore take that reading off the list too, and a reading that is no longer on the list stores nothing. The people who were waiting still get their answer. They asked before the change.
