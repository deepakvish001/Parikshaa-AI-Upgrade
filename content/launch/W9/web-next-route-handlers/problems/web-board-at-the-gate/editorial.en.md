## An address without a page

A folder in `app` with a `page.tsx` answers with a page. A folder with a `route.ts` answers with whatever you return. The path of the folder is the address: `app/api/next-trek/route.ts` answers for `/api/next-trek`. The word `api` has no special meaning, it is only a good habit.

The name of the function is the method of the request. `GET` is for asking. If somebody sends a `POST` here, Next.js answers 405 by itself, because no function of that name is there.

## The answer

```ts
export async function GET() {
  return Response.json(await nextTrek());
}
```

`Response` is not something of Next.js. It is the same class that browsers have, the one that `fetch` gives you. `Response.json` does two things: it turns the object into text, and it writes the header `content-type: application/json`. The board looks at this header before it trusts the text.

## Fresh each time

A `GET` like this one runs at every request. So the number of seats is always the one of this moment. (A page without anything that changes is different: it is drawn once, when the site is built.)

## Common mistakes

- **Forgetting `await`.** `Response.json(nextTrek())` turns the promise itself into JSON. The result is `{}`, with the status 200, and no error tells you.
- **`new Response(JSON.stringify(…))`.** The letters are right, but the header says plain text.
- **A sentence in place of an object.** A person can pick the name out of it; a program should not have to.

[[code-tabs]]
