## Two halves

A page in the App Router is a server component. It can be `async`, so `app/page.tsx` awaits `getRooms()` and never sends that code to the browser. Typing and ticking need state, and state lives only in a client component, so `components/room-finder.tsx` starts with `"use client"`.

A client component is still drawn once on the server. That is why the rooms are in the first HTML even though the finder is a client component.

## What crosses the line

The props of a client component are written into the page, so that React can take the page over in the browser. If the page hands over the rooms as they are, every reader can find the door codes in the page's source, though nothing on the screen shows them. So the page makes new objects with the four fields a reader may see. TypeScript does not help here: an object with one field too many still fits the type.

## Filtering

The typed text and the checkbox are the state. The list is worked out from them each time, so the two filters can never disagree.

[[code-tabs]]
