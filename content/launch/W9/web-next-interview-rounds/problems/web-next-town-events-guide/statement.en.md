**Build a small events guide in the five open files under `app/` and `components/`.** You may add files. `lib/events.ts` holds the events (not sorted by time), the wards and `dayLabel()`; it, the layout and the style sheet stay as they are.

| Address | What is there |
|---|---|
| `/` | The heading `Events in Nadipur`. Then, for each day with events, the day as an `<h2>` such as `Thursday 14 January 2027`, and under it that day's events, each with time and ward: `07:30, Ghat` |
| `/events/kite-morning` | The event: its title as the `<h1>`, day and time as `Thursday 14 January 2027, 07:30`, the place, the text about it, and a link with the ward's name to that ward's page |
| `/wards/old-bazaar` | The heading `Events in Old Bazaar`, and only that ward's events, each with day and time: `Saturday 16 January 2027, 10:30` |

**Lists.** Days and events are ordered by time, earliest first, on `/` and ward pages. Each event is one `<li>` in the page's `<main>` with one link: the event's title, to its page.

**A ward without events** has its heading, the text `No events in Tekdi yet` (with its own name) and no list item.

**Browser tab titles.** Event page: `Kite morning on the steps | Nadipur Today`. Ward page: `Events in Old Bazaar | Nadipur Today`. The rest keep `Nadipur Today`.

**The row of links on top** is `WardNav`, on every page: `All events`, then the five wards in file order. The link of the current page has `aria-current="page"`, and no other link has it. On an event page and on a missing page, none has it.

**A missing page** (unknown event, unknown ward, any other address) answers with status 404, the heading `We could not find this page` and a link `See all events` to `/`.

**Moving about.** Clicking any of these links brings the next page without a full page load. On a phone, 375 px wide, nothing scrolls sideways.

Example: on 16 January there are four events. The `<h2>` appears once, and the first event under it is `Free blood pressure camp`, at 09:00.
