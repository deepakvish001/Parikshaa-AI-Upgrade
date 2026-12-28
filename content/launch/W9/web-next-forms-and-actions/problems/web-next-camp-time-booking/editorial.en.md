## Why the pages were old

Nothing on `/` or `/slots` depends on who asks, so Next.js draws both once, at build time, and hands out the same HTML from then on. That is fast, and right as long as the bookings do not change. `addBooking` changes the data, not the drawn pages. Somebody has to say that they are out of date, and the action is the one who knows.

`revalidatePath("/slots")` throws away the drawn page of that path. The next visit draws it anew. It speaks of one page only, so the home page needs a line of its own. Ask after each change: **which pages show this?** With `revalidatePath("/", "layout")` every page below the root layout is made new: right too, but more work for a big site.

## Then go on

`redirect("/slots")` sends the browser to the list. In a server action the answer already carries the new page, so nothing is loaded from the start.

`redirect` does its work by throwing. Two things follow:

- Nothing after it runs. `revalidatePath` comes first.
- A `catch` around it catches it, and the person stays where they are. Put only the risky line inside `try`, and `redirect` after it.

[[code-tabs]]
