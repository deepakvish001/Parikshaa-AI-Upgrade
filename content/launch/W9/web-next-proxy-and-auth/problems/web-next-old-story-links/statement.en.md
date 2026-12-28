Nadipur Today has a new site. But readers still hold links to the old one, in chats and on posters in the bazaar. Those links must keep working.

**Write `proxy.ts`.** Its function `proxy` sees every request before a page is chosen. The pages are ready and stay as they are.

| Address asked for | What happens |
|---|---|
| `/news/104` | Moved for good: status `308`, `location` is `/stories/104` |
| `/news/104?from=chat` | The same, and the query is kept: `/stories/104?from=chat` |
| `/story.php?no=104` | Moved for good: status `308`, `location` is `/stories/104`, with no query |
| `/mela` | Shows the page `/events/winter-mela`, status `200`. The address bar still says `/mela` |
| any other address | Goes on as it was asked for |

- `104` is only an example. The same holds for every number.
- `/newsletter` is a page of the new site. It is not an old story link.
- Every page's answer, `/mela` too, carries the header `x-served-by` with the value `new-site`. On the two kinds of moved links the header does not matter.

**Example:** a reader opens `/news/117?from=poster`. The browser goes to `/stories/117?from=poster` and shows "Reading room stays open till ten".
