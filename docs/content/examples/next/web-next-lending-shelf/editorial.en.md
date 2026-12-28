## One store, two doors

The page and the API are two ways to the same list, so both go through `lib/store.ts`. Neither keeps items of its own.

## The form

A form's `action` can be a function. With `"use server"` at the top of `app/actions.ts`, the browser gets no code of it, only a way to call it. The function reads the fields from `FormData`, trims them, and stops when one is empty. This check belongs on the server: anyone can send a form without the page.

After the item is kept, the page in the browser is still the old one. `revalidatePath("/")` says that the home page is out of date, and the action's own answer brings the new list along. So the page is not loaded again.

## The route

`request.json()` throws when the body is not JSON. Caught and turned into `null`, it falls into the same check as a missing field, and the caller gets a `400` that says what is needed. A `201` with a `location` tells the caller that something new exists, and where.

[[code-tabs]]
