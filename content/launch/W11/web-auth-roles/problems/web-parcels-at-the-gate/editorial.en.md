## The idea

A login says who somebody is. It does not say what is theirs. The old routes asked only "is somebody logged in?", and so everyone with an account could read every parcel by counting: 41, 42, 43. This is one of the most common holes on the web. At work it is called IDOR, or broken object level authorization.

The cure is one question for every single thing: **is it for the person who asks?**

## Step by step

**1. One place that finds a parcel.** Both routes with an id need the same two checks, so put them together:

```js
function findMine(req) {
  const parcel = findParcel(req.params.id);
  return parcel?.flat === req.person.flat ? parcel : undefined;
}
```

Whoever writes the next route calls `findMine` and cannot forget the owner.

**2. The same answer for "not there" and "not yours".** A `403` would say: it exists, but not for you. Then a stranger could count how many parcels a society gets, or see that a flat is empty this week. With one `404` for both there is nothing to learn. `findMine` gives `undefined` in both cases, so the route cannot even tell them apart.

**3. Mind the order.** The route also answers `409` for a parcel that was collected before. If that question comes first, a stranger who tries number 41 hears "collected already", and knows it was there. Ask for the owner before anything else.

**4. The list and its count.** Filter first, count after. A total of the whole society beside a short list tells too much as well.

## Common mistakes

- **Taking the flat from `?flat=`.** The sender can write any flat there. Only the login knows the right one.
- **Guarding the reading, not the doing.** People test the page they see and forget the route behind the button.
- **Long random ids in place of a check.** They are harder to guess, but ids travel in links, logs and screenshots. The check is still needed.

With a database the owner goes into the question itself: find the parcel with this id **and** this flat. Then a wrong one never leaves the database. A real server also writes many `404`s from one person into its log, since somebody may be counting.

## The whole solution

[[code-tabs]]
