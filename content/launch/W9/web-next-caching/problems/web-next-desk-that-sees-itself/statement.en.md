At the desk Farida moves the camp in Nashik to another day. The list above the form still shows the old one, so she moves it again. She changes the helpline, sees it on the desk's page, and visitors go on calling the old number.

Both actions save well. What follows the saving is wrong. Correct `app/desk/actions.ts` and `components/camp-list.tsx`:

- **`moveCamp`**: `components/camp-list.tsx` keeps the list with `unstable_cache`, for the home page and the desk, but the kept answer has no tag. After a move the desk shows the new day **at once**, in the same answer, without loading the page again. The next visitor of any page with the list sees it too.
- **`changeHelpline`**: the number stands in the root layout, so it is part of **every** page. After a change all pages have the new one, for every visitor.
- Neither action does more than that. The page `/rules` has no camps, and it is not drawn again when a camp is moved. `/api/reads` counts that under `rules`.

An empty field changes nothing. That part is ready. The project works without `cacheComponents`, like most projects that exist today.

**Example.** The list says `Nashik: 10 January`. Farida moves it to `24 January`, and the list says `Nashik: 24 January`. She changes the helpline to `1800 555 000`, and `/`, `/rules` and `/desk` all begin with `Raktdaan Camp, helpline 1800 555 000`.
