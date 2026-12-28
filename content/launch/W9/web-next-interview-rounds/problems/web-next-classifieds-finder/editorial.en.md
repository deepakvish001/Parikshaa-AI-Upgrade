## One place for the truth

Say this first in the interview: the address is the state. The page reads it, the form and the links write it, and nobody keeps a copy. Then sharing, loading again, Back and Forward are not four features. They come by themselves.

Keep a copy in `useState` beside the address, and you spend the rest of the hour making the two agree.

## The way through

Begin on the server, with addresses typed by hand. `searchParams` is a promise in version 16, and each value is a text, a list of texts or `undefined`. Turn it into four clean values in one small function: known ward, known sort, page from 1 up. After that no code has to think about `abc` again. Then filter, sort, count, cut out the page, in that order. The last page is known only after counting, so there the page number gets its upper limit.

Test this with six addresses before you touch the form. After twenty minutes the hard half is done, and it works without any script.

## The form

A form with `method` GET already does what is asked: it writes its fields into the address. `Form` from `next/form` is that same form, but it changes the page without loading the site again. The browser encodes `&` and `%` itself, and since the form has no field for `page`, a new search begins on page 1.

## Where it goes wrong

**Back.** The list goes back, but the fields keep the last search. `defaultValue` is read once, when a field is made, and moving inside the site keeps the field. A `key` made from the three values makes new fields for a new address. You do not see this in your first test, because you go forward.

**Links made by hand.** `/ads?q=${q}&page=2` works for `table`. For `&` the search ends early, and `+` arrives as a space. `URLSearchParams` writes them correctly.

**Page 9999.** `slice` past the end gives an empty list, and a reader with an old link sees "23 ads" and none of them.

[[code-tabs]]

## What to ask, and what comes next

Ask how many ads there will be. For 23, filtering in memory is right. For 50,000 the filter, the order and the page go into the database query, with an index. The function that cleans the address stays the same; teams often write it with a schema library.

With more time: show ads while one types, after a short pause and with `router.replace`, so that Back does not go through every letter. Then a page title that names the search, and `robots` rules, so that search engines do not read every mixture of filters.
