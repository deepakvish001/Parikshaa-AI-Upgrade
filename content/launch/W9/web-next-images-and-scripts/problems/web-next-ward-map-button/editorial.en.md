## Code that waits for the press

A normal `import` at the top puts the map and all its houses into the code of this page, for every reader. `import("./ward-map")` inside a function is different: the build puts the map into files of its own, and the browser asks for them when the function is called.

`dynamic()` from `next/dynamic` makes a component out of such a function. The function runs when the component is **drawn** for the first time. That is why `open && <WardMap />` matters. Draw the map always and hide it with `hidden` or CSS, and the page looks right while every reader still pays for the map. You only see it in the network tab, or on the phone bill.

## What stands there meanwhile

`loading` is drawn until the code has come. With no text, a press on a slow line seems to do nothing, and people press again. With a text one line high, the page below jumps when the map lands. So the text gets the size of the map.

## Away from the server

A client component is drawn on the server too. After a press that does not matter: the server has long finished. But for `/?map=open` the box is open from the start, and the server would run a file that reads `document` and `window`. The reader may notice little, because the browser tries again. The server's log fills with `document is not defined`. `ssr: false` leaves the map out there and sends the `loading` text. It is allowed only in a client component.

Keep `dynamic()` outside your component. Inside, each drawing would make a new kind of component, and the map would start again from nothing.

[[code-tabs]]

At work, do this for things that are large and seldom opened: maps, editors, charts, a chat box. For something small, the extra request costs more than it saves.
