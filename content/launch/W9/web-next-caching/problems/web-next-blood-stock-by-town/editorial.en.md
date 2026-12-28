## What the key is made of

`"use cache"` keeps the result of a function under a key. The key is made of which function it is and **all its arguments**, the props of a component and variables from outside that it uses included. The same key gives the same answer, without running the function. A new key runs it.

So each argument divides the cache. With the town alone there are two answers for two towns. With the name as well there is one for each visitor, and it hardly ever helps: that is the page of today with more memory. Whether the function uses the argument does not matter. It counts because it was handed over.

## Three questions before something goes in

1. **Does the answer depend on it?** The name does not change the stock. It stays in the page.
2. **Can it be done afterwards?** The order can. `toSorted` gives a new list for this visit, from the same answer.
3. **Are there several ways to write the same thing?** `nashik` and `Nashik` are different texts, so they are different keys. Write the town in one way first.

## Why the function and not the page

The search text is there only when somebody comes. A function with `"use cache"` may not read `searchParams`: it would have to wait for the visitor. So the part outside reads them and hands in the one value that counts. `cacheLife("minutes")` lets an answer be used for about a minute before a new one is fetched.

[[code-tabs]]
