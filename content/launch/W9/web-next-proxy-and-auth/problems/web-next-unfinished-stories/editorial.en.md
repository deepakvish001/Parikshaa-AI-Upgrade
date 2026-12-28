## Why two checks were not enough

The proxy sees that there is a cookie, not whose it is. It also runs only for the addresses in its matcher, and `/api/drafts` is not among them.

The layout looks like a wall, but it is only a frame. In the App Router the page is drawn on its own, and the layout merely decides where to put it. When the layout leaves `children` out, the page has already run: its result can still travel in the data that Next.js sends along for the browser. Look at the source of the page and the draft is there. Besides, a layout is not drawn again when you go from one draft to the next.

And both ask "is somebody signed in?". The right question is "is this draft yours?".

## The check stands beside the data

Three places need a draft: the page, `generateMetadata` for the text in the browser's tab, and the route handler. If each has its own check, one is forgotten sooner or later. Often it is the title in the tab, since nobody thinks of it as a page.

So `findDraft` does it: it asks who is signed in and gives only that person's draft. A new caller gets the check without knowing about it. `deleteDraft` goes through `findDraft` as well: a door for writing needs the same lock as a door for reading.

[[code-tabs]]

## 404, not 403

`403` for a colleague's draft says: there is something here. With a title like `mill-wall` in the address that is news already. When both cases give the same `null`, both answers are the same by themselves.

## At work

With a database the owner belongs in the query, `where id = … and reporter_id = …`, so a foreign row never reaches the program. Next.js calls such a file a data access layer. The proxy is still useful, as a quick way to the sign-in page, but never as the lock.
