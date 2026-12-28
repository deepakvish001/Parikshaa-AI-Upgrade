A mandi's server sends out price lists. A phone may keep a copy in its **own** cache. The traders' office keeps copies for everybody in a **shared** cache. The server says with each list what a cache may do, in the header `Cache-Control`.

Its value holds **directives** with a comma between them; there may be one space before and one after the comma. A directive is a name, or a name, `=` and a value: `no-cache`, `max-age=60`. Capital and small letters in names mean the same.

**Write `checkCopy(place, age, passed, control)`.** `place` is `own` or `shared`. `age` is how many seconds old the list already was when it came to this cache (the header `Age`). `passed` seconds have gone by since then. `control` is the value of `Cache-Control`, or an empty text. Now somebody wants the list. Return the first answer that fits:

1. `not stored`, when `no-store` is there, or when `private` is there and the cache is shared.
2. `ask`, when `no-cache` is there: the copy is kept, but the server is asked before every use.
3. The list has a **lifetime** in seconds: in a shared cache the value of `s-maxage` if it is there, in all other cases the value of `max-age`. An own cache does not look at `s-maxage`. Without a lifetime: `ask`.
4. `use`, when `age + passed` is **less than** the lifetime. Otherwise `ask`.

All other directives are skipped. Real caches know more of them, and without a lifetime they may guess one.

The program around your function reads the questions and prints.
