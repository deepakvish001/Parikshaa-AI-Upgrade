**In `style.css`, put each red badge on the top right corner of its box.** The HTML is fixed. Each `.slot` holds one white box, `.tiffin`; inside it, after the texts, is the badge `.count`.

- The badge's top edge is `10px` above the box's top edge.
- The badge's right edge is `10px` outside the box's right edge.
- This is the same for 1, 2 and 3 digits. A longer number makes the badge wider, growing to the left.
- The badge's look is given: `28px` high, at least `28px` wide. Keep it.
- The badge takes no room inside the box. A box with a badge is as high as one without beside it.
- The site office has no order today, so its box has no badge.
- All this holds from 320 px up, and the page never scrolls sideways.

For example, the badges `3` and `108` are not equally wide, but both end exactly 10px outside their boxes.
