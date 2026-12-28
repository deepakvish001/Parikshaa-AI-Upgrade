## Before you open a file

A strong candidate first makes each complaint happen. It takes ten minutes and saves thirty. While you do it, say what each report rules out.

- Farida's notice is on one page and not on the other. So the save worked, and the store is right. The front page is old, and it is old on every computer: the copy lives on the server.
- Sanjay's first visit was quiet, every later one is not. Something is different after a choice, and only in his browser.
- Lata gives numbers: four answers of 150 ms make 600 ms when they are asked one after another.

Then read only the code on that path, mend one thing, and try again.

## The notice that does not arrive

The build draws `/` once, because nothing in it depends on the visitor. Next.js keeps that page until someone says it is out of date. Both actions said so for `/desk` alone. `revalidatePath("/")` marks the front page as well, and the next visit draws it anew.

`force-dynamic` on the front page also makes Farida happy. But then 40,000 visits a day read the store, for a page that changes a few times. And look for the brother of each fault: taking a notice down had the same gap, though nobody had complained yet.

## The page that flickers

React expects its first drawing in the browser to equal the server's HTML. The server cannot see `localStorage`, so it drew `All wards`. The browser read `Ghat` at once and drew something else. React then throws the HTML away and starts again: that is the flicker and the red error (a hydration mismatch).

So the first drawing must use what the server knew, and the remembered ward comes right after. `useSyncExternalStore` has a place for this: its third argument is the value for the server and for the first drawing. An effect that sets the state after the first drawing works too. Drawing nothing until the browser is ready also ends the error, but it takes the notices out of the HTML.

## The page that waits in a row

Each `await` stops the function, so the next question is asked only after the answer. The four need nothing from each other: `Promise.all` asks them together. The ward board hides the same wait better. Its page waits for the water hours, and only then are the two components drawn that ask the rest.

[[code-tabs]]

## What to say at the end

Tell the story of each: what I saw, where it was, how we would see it sooner. A test that saves and then opens the front page finds the first. Error reports from real browsers find the second. A trace of the server's requests, drawn as bars, shows the third as a staircase. With more time: one place that knows which pages show notices, or a tag for the data (`updateTag`), so a new page cannot be forgotten. Slow boxes can stream in with `Suspense`.
