## Look before you cut

A strong candidate starts with two pictures: the page's source, and the answer of `/api/front`. The first is empty, the second holds the phone numbers. Now both troubles are proven, and you can check your work against them at the end.

Then ask one question of every part of the page: does it need the browser? Say the answers aloud.

| Part | Browser? |
|---|---|
| Reading the stories, setting the text | No |
| Heading, titles, ward and time | No |
| The chosen ward, the text size | Yes, they are state |

So only a small part stays a client component. The rest goes to the server.

## Drawn parts instead of data

The usual first step is to move `"use client"` into a story list and pass it the stories. The HTML is full at once, and the interviewer asks: what is in the props? Everything that a client component gets is written into the page for React. Pass the whole story, and the numbers are in the source again.

Taking out `phone` mends that. But the list still imports `setText`, so the typesetter goes to every phone. The better cut: the page draws each `<article>` on the server and passes it as a finished element, next to the `ward` it belongs to. A client component may hold server parts in its props or its `children`. It decides which ones to show and never knows how they were made.

The file `lib/stories.ts` must not be imported in the browser part either, not even for the list of wards. In real projects one line at its top, `import "server-only"`, makes the build fail when somebody tries. A type may be imported: types vanish in the build.

## The forgotten door

After the move the page no longer calls `/api/front`, and it is easy to forget. But the address is public. Write down the fields that go out, one by one. Removing the bad one works today, and leaks the next secret field that somebody adds.

[[code-tabs]]

## What to check, and what comes next

Search the page's source for `90000`. Press **Large text**, then change the ward: the size must stay. If the ward is a link that loads the page again, this state is lost. Putting the ward into the address with the router is a good answer as well, and then a reader can share it.

With more time: measure before and after on a slow phone, so that you can show the gain; give each story a page of its own; decide how often the front page is drawn anew, since it is now made at build time. A build is no place for the morning's news: `revalidate`, or a call after each save, would come first.
