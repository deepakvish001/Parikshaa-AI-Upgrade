Nadipur Today wants a small events guide before the kite week. The desk has typed the events into a file, in the order in which people handed them in. The design is ready. You build the pages.

**Build the site in the five open files under `app/` and `components/`.** You may add files of your own. `lib/events.ts` holds the events, the wards and `dayLabel()`; it, the layout and the style sheet stay as they are.

| Address | What is there |
|---|---|
| `/` | The heading `Events in Nadipur`. Then, for each day that has events, the day as an `<h2>` such as `Thursday 14 January 2027`, and under it that day's events, each with its time and ward: `07:30, Ghat` |
| `/events/kite-morning` | The event: its title as the `<h1>`, the day and time as `Thursday 14 January 2027, 07:30`, the place, the text about it, and a link with the ward's name to the page of that ward |
| `/wards/old-bazaar` | The heading `Events in Old Bazaar`, and the events of that ward alone, each with day and time: `Saturday 16 January 2027, 10:30` |

**Lists.** Days and events stand by time, the earliest first, on `/` and on the ward pages. Each event is one `<li>` in the page's `<main>`, and holds one link: the event's title, to its page.

**A ward without events** has its heading, the text `No events in Tekdi yet` (with its own name) and no list item.

**Titles in the browser's tab.** An event's page: `Kite morning on the steps | Nadipur Today`. A ward's page: `Events in Old Bazaar | Nadipur Today`. The rest keep `Nadipur Today`.

**The row of links on top** is `WardNav`, on every page: `All events`, then the five wards in the order of the file. The link of the page one is on has `aria-current="page"`, and no other link has it. On an event's page and on a page that does not exist, none has it.

**A page that does not exist** (an unknown event, an unknown ward, any other address) answers with status 404, the heading `We could not find this page` and a link `See all events` to `/`.

**Moving about.** A click on any of these links brings the next page without a whole page load. On a phone, 375 px wide, nothing scrolls sideways.

Example: on 16 January there are four events. The `<h2>` is there once, and the first event under it is `Free blood pressure camp`, at 09:00.
