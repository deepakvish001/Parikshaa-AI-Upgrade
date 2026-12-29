**Write the function `notice`** that works out a fine and prints a notice for one late book.

The first `grace` days are free, every later day costs `rate` rupees, and one fine is never more than `cap` rupees. The variables `grace`, `rate` and `cap` are already set.

It gets `$1` the notice number, `$2` the reader, `$3` the book, `$4` the days late and `$5` a note. It must set the variable `fine` and print exactly this:

```
== NOTICE 1 ==
Dear READER,
"BOOK" is DAYS day(s) late.
Fine: Rs FINE
Pay at the $DESK counter.
Note: NOTE
== END ==
```

The line `Pay at the $DESK counter.` is printed only when the fine is more than `0`, and `$DESK` is written **as it is**, dollar sign and all. An empty note is printed as `-`.
