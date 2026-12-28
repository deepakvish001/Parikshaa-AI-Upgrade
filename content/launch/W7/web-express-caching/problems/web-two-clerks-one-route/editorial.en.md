## The idea

The server cannot know who has a page open. But the clerk's browser can say **which state of the route it saw**. If that is still the present state, nothing can be lost, and the save goes through. If not, the clerk gets the new state and decides again.

## Step by step

**1. The tag.** It is made from the stored route, so the server can work it out at any time and remembers nothing:

```js
function tagOf(route) {
  return `"${createHash("sha256").update(JSON.stringify(route)).digest("base64url").slice(0, 20)}"`;
}
```

A version number that each save raises does as well. It is what people often use at work, as a column in the table.

**2. The order.** First `404`, then `428` ("you must say what you saw"), then `412`. The `412` carries the route and its tag, so the page can show both states and save again.

**3. Look and save as one step.** `save` takes 25 ms. A second request that compares in this time still finds the old route. So the whole work waits for the work before it:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

The `catch` keeps one failed save from stopping all later ones. With a database you would put the version into the condition of the update and look at how many rows it changed.

## Common mistakes

- **Compare, then save.** Right in every test done by hand. With three saves at once all get `200`, and two changes are lost without a word.
- **Comparing only if a tag came.** The careless caller, whom the rule is for, goes straight through.
- **The old tag after a save.** The clerk saves, changes one more thing, and is told that someone else was there.
- **Using the tag Express makes.** It begins with `W/`, a weak tag, and the HTTP standard says that a weak tag never fits an `If-Match`.

## The whole solution

[[code-tabs]]
