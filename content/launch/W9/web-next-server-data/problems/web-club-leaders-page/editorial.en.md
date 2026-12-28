## A letter to yourself

The page is drawn on the server, and the API runs on the same server. When the page calls `fetch("http://localhost:3000/api/leaders")`, the program writes a letter to itself, posts it, and waits for the postman. That goes wrong in three ways:

- **The address.** On another machine the site has another port or name. A short address like `/api/leaders` does not help: on the server there is no page to start from, so `fetch` refuses it.
- **The build.** While the site is being built, nothing is running yet, so a page drawn then cannot ask at all.
- **The cost.** Every visit becomes two, and the list is turned into JSON and back for nothing.

## One function, two doors

What both need is the work itself. It goes into `lib/leaders.ts`:

```ts
export async function getLeaders(): Promise<Leader[]> {
  const rows = await readRoster();
  return rows
    .filter((row) => !row.away)
    .sort((a, b) => b.treks - a.treks)
    .map(({ name, village, treks }) => ({ name, village, treks }));
}
```

The route answers with `Response.json(await getLeaders())`. The page awaits the same function and draws the list. The API stays, because the app is another program and has no other way in.

Many teams keep all such functions in one folder, and let no page read the data in any other way. A rule like "phone numbers never leave" then has one place, and one place to check.

## The last step matters

`{ name, village, treks }` builds a new object with three fields. Without it the function still fits its type, because an object with more fields is fine for TypeScript, and the API would give out every phone number.

## Common mistakes

- **Asking from the browser instead.** With `useEffect` the address problem goes away, but the page arrives empty and the visitor waits twice.
- **Reading the roster in the page.** It works, but now the rules are written twice, and one day only one of them is changed.
- **Letting the page be drawn at build time.** Nothing in this page tells Next.js that the roster changes, so the line `dynamic = "force-dynamic"` has to stay.

[[code-tabs]]
