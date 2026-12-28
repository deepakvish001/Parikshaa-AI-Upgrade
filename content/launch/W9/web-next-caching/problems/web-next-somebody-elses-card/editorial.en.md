## Three ways to the wrong person

**1. The kept answer.** `cardOfToday()` had no argument, so it had one key and one answer: the card of whoever came first. Next.js does not let a function with `"use cache"` read cookies, precisely because its answer is for everybody. The variable in `lib/who.ts` went round that guard.

**2. The variable in the module.** Taking the cache away is not enough. One server process answers many people at once, and all of them share the variables of a module. Asha's key is laid down, her request waits for something, Ravi's key is laid over it, and Asha reads Ravi's. It does not happen when you test alone. What belongs to one request goes from function to function as an argument.

**3. The caches outside.** `cache-control: public` allows every cache between the server and the phone to store the answer and give it to the next one who asks for the same address. For one person's data write `private, no-store`.

## Why not one kept card for each key?

`readCard(key)` with `"use cache"` would give each person the right card. But then private data lies in a cache made for everybody, one entry for each person, hardly ever used twice. And the card is old: today's donation is missing.

## What may be kept

Divide by owner, not by page. The camps are the same for all, so they keep their own small function. The card is read for each visit, and `<Suspense>` lets the rest of the page be there meanwhile.

[[code-tabs]]

## How to find such a thing

Test with two people, one after the other and at the same moment. A test with one person never shows it.
