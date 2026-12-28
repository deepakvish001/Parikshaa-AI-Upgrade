## Long life, and a way to end it

Without a word about time, `"use cache"` keeps an answer for 15 minutes. `cacheLife("max")` makes it 30 days. That is safe only when somebody tells the site of each change. So the two belong together: a long life, and labels.

## Labels on kept answers

`cacheTag("camp:nashik")` inside a kept function puts a label on its answer. The label has nothing to do with the key. It is a handle for later: `revalidateTag("camp:nashik", …)` finds every answer with this label, on whatever page it is used.

Ask of each kept answer **which changes make it wrong**. The page of Nashik only by a change of Nashik, so it gets a label of its own. The list by a change of any camp, so it has a label that every call names. With one label for everything the site is right too, but each small change sends a question to the office for every camp.

## How old may it be?

The second argument says for how long an old answer may still be shown.

- **`"max"`**: mark it as old, but go on giving it out. The next visitor gets it at once, and that visit starts the fetching of a new one. Nobody waits. This is called stale-while-revalidate, and it is right for most changes.
- **`{ expire: 0 }`**: do not show it again. The next visitor waits for the office and sees what is true. It is for changes that would send people to the wrong place.

Nothing is fetched by the call itself. The next visit does that.

In a server action there is also `updateTag(tag)`, for a person who has to see their own change. A route handler like this one cannot use it.

[[code-tabs]]

## Before it goes live

Anybody can call `/api/changed`. A real site checks a secret that only the office knows, before it does anything.
