## A redirect is thrown

The code reads well: look the code up, send the visitor on, and if something fails, say so. But `redirect()` has to stop the page in the middle, and in JavaScript only one thing can do that from inside a function: throwing. So `redirect` throws a special error, and Next.js, further up, catches it and answers 307. `notFound()` does the same for 404.

A `catch` in between does not know the difference. It gets the special error first and takes it for a locked book. Nothing appears in the log, because in the eyes of the program everything went right.

## Keep the try small

A `try` should hold the one line that may fail in a way we expect:

```tsx
try {
  return { ok: true, slug: await trekOfCode(code.toUpperCase()) };
} catch (error) {
  console.error(error);
  return { ok: false };
}
```

What comes out is a **value** with three faces: found, not in the book, no book. After that nothing is caught any more, so `notFound()` and `redirect()` can throw as they like.

## Expected or not

A locked book is a nuisance, but one that we know. It belongs to the normal life of this page, so it is drawn like any other answer, with a way out for the visitor. A mistake in the program is something else. Do not catch that here: let it fly to `error.tsx`, where it is seen.

And a locked book is no 404. "We do not know" and "there is none" are different, and a browser, a search engine or an app remembers a 404.

## If the try has to be big

Sometimes the call stands deep inside other people's code. Then the `catch` can hand the special errors on with `unstable_rethrow(error)` from `next/navigation`, as its first line. As the name says, this may still change. The small `try` never will.

## Common mistakes

- **Moving only the redirect.** `notFound()` in the `try` is swallowed in the same way.
- **`return redirect(…)` inside the `try`.** The `return` changes nothing: the throw comes first.

[[code-tabs]]
