## First, read and ask

A strong candidate does not type for the first five minutes. They read the brief twice, open the data file, and notice two things: the file is not in order of time, and Tekdi has no event. Both are in the brief for a reason.

Good questions to ask: may an event be over, and should it then disappear? Can two events have the same slug? Here the brief answers what matters, so say your assumption aloud and go on.

## Then a way through, thin first

Make one path work from end to end: the home page with plain links, the event's page, the way back. After ten minutes you have a site that can be shown. Then the ward pages, then the edges.

Two things are needed twice: the order of time and the list. Put them in one file, `components/event-list.tsx`. Say why: when the desk changes the order, it changes in one place.

## The places where people lose marks

**An unknown ward.** Filtering by `xyz` gives an empty list, so the page cheerfully says "No events in xyz yet" with status 200. Search engines then keep it. An empty ward and an unknown ward are two different cases: look the ward up first, and call `notFound()` when it is not there. `generateMetadata` does the same lookup, so it needs the same care.

**The marked link.** The layout is not drawn again when one moves from page to page. So the mark cannot be worked out there on the server: `WardNav` is a small client component that reads `usePathname()`. And compare whole addresses. Every address starts with `/`, so `startsWith` marks `All events` everywhere.

**The order inside a day.** Sorting by date alone looks right, because the days are right. Compare date and time together. Written as `2027-01-16 09:00`, they sort correctly as text.

[[code-tabs]]

## What to say at the end

Say what you tested: an empty ward, a wrong address, a phone's width. Then say what would come next with one more hour: `generateStaticParams`, so that all pages are ready at build time; events that are over; a description and a picture for shared links. In real projects teams often put the ` | Nadipur Today` part into the layout as `title.template`, and each page then gives only its own words.
