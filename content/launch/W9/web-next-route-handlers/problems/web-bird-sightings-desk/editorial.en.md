## A type is not a check

`(await request.json()) as NewSighting` looks safe, and does nothing at all. Types are gone when the program runs. The sender can write `"count": "6"`, and the text goes into a list that TypeScript believes to hold numbers.

The honest type of something that comes from outside is `unknown`:

```ts
const body: unknown = await request.json().catch(() => null);
```

With `unknown` TypeScript allows nothing until you have looked. First: is it an object, and not `null`? (`typeof null` is `"object"`, an old mistake of the language.) Then: is `bird` a string, is `count` a whole number? After the tests, the compiler knows the types by itself, and what comes out is a real `NewSighting`, without `as`.

## All errors at once

The app shows the errors beside its fields. If only the first one comes, the walker mends it, sends again, and is refused again. So the function collects them, under the name of each field.

## Take what you know

`{ bird: bird.trim(), count }` makes a new object with two fields. With `{ ...body }` everything that was sent would go into the store. Here somebody could choose the `id`; elsewhere it is a price, or `"admin": true`.

## 400, not 500

When half a text arrives, `request.json()` throws. Without a `catch` the answer is a 500, which says "the server is broken". But the sender made the mistake, and should hear so.

At work this checking is mostly done with a library such as `zod`: you write the shape once, and both the check and the type come from it. What it does inside is what you have written here.

## Why the handler does not live beside the page

The page is at `/sightings`, and it would be natural to put `route.ts` there too. But a folder answers **either** with a page **or** with a handler: a `GET` for this address could not know which one is meant, and Next.js refuses to build. So handlers mostly get a branch of their own, `/api/…`.

[[code-tabs]]
