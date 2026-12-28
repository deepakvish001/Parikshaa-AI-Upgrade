## A kept answer that can be found

`unstable_cache(readCamps, ["all-camps"], { tags: ["camps"] })` gives back a function that asks the book once and then hands out the kept answer. The list in the middle is part of its key, and so are the arguments of a call. The tags are for later: without one, nobody can say that this answer is old.

## Your own change comes first

`revalidateTag("camps", "max")` means: old, but still good to show while a new one is fetched. For visitors that is fine. For the person who has just pressed **Move** it looks as if nothing was saved, and they do it again.

`updateTag("camps")` is made for this. It throws the kept list away. The answer of the action already holds the page drawn with the new one, and the next visitor gets it too. It works only in server actions, because only there somebody is waiting for their own change. A route handler reaches the same with `revalidateTag(tag, { expire: 0 })`.

## What a path means

`revalidatePath` goes by the place in the site, not by the data:

| Call | What is drawn again |
|---|---|
| `revalidatePath("/")` | the home page alone |
| `revalidatePath("/desk")` | the desk's page alone |
| `revalidatePath("/", "layout")` | the root layout and every page below it |

The helpline is in the root layout. Each page was drawn at build time together with it, so each kept page holds the number. Only the third call reaches them all.

[[code-tabs]]

## No more than needed

`revalidatePath("/", "layout")` after each move would be right as well, and wasteful: the whole site is drawn anew for one line in a list. A tag names the data, wherever it is shown. Use a tag for data, and a path for what belongs to a place, such as a layout.
