At the Ward 14 office the clerk works in another tab most of the day. The messages page is open too, and its tab should tell how many messages nobody has read. The page itself works already; only the tab always says `Ward office`. **In `ward-inbox.jsx`, make the title of the browser's tab follow the unread messages.** The other files are fixed.

- With 3 unread messages the title is `(3) Ward office`. This is so from the first moment, before anybody clicks.
- With none unread it is `Ward office`, without brackets.
- It is right after every change, whatever caused it: a message is opened, **Mark all as read** is pressed, or a new message comes in.

`messages` comes from the parent and grows when a new message arrives. The button **A new message comes in** below the list lets you try that. Opening a message that was read before changes nothing.

You cannot see the real tab in the preview. So the strip at the top of the page is a picture of it: it always shows the page's present title.

**Example.** The page opens and the tab says `(3) Ward office`. Open "Street light is out": `(2) Ward office`. Press **Mark all as read**: `Ward office`.
