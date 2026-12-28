## Two memories

**The server** keeps the tokens under the tag `tokens`, once for all screens. `revalidateTag("tokens", { expire: 0 })` in the route throws them away. With `"max"` they would only be marked as old, and the first to ask gets the old ones once more. Here the first to ask is the very page of the doctor. `updateTag` would fit as well, but it works only in server actions, and the button on the wall needs an address.

**The browser** keeps the pages it has fetched, so that a link opens at once. It knows nothing of the `fetch` in our button. A server action that calls `updateTag` or `revalidatePath` brings the open page up to date with its own answer. After a call to a route handler we have to do it: `router.refresh()`.

## What refresh does

It asks the server for the parts of the current page that are drawn there, and lays them over the old ones. The browser's own state is not touched: the typed note, the place on the page, an open menu. The pages it had remembered are forgotten, so the hall's screen is fetched anew too. `location.reload()` also brings the new token, but it begins from nothing, and the note is lost.

The order matters. If the page asks before the server has forgotten, it gets the old answer.

## When is it done?

`router.refresh()` gives nothing to wait for. In a transition React knows: `working` stays true until the new page is there. So the button wakes up with the new token on the page and not a moment before. That moment is when a person was skipped.

[[code-tabs]]
