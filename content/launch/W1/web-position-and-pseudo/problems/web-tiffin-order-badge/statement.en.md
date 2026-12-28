Meena sends lunch to six places. On her page a red badge tells how many boxes each place gets, but the badges stand under the text, where the packer misses them. **In `style.css`, put each badge on the top right corner of its box.**

The HTML is fixed. Each `.slot` in the list holds one white box, `.tiffin`. Inside the box, after the texts, is the badge, `.count`.

- The badge's top edge is `10px` above the top edge of its box.
- The badge's right edge is `10px` outside the right edge of its box.
- This is the same for 1, 2 and 3 digits. A longer number makes the badge wider, and it grows to the left.
- The badge's look is given: `28px` high, at least `28px` wide, wider when the number needs it. Keep it.
- The badge takes no room inside the box. A box with a badge is as high as the box beside it without one.
- The site office has no order today, so its box has no badge.
- All this holds on every screen from 320 px up, and the page never scrolls sideways.

For example, the badges `3` and `108` are not equally wide, but both end exactly 10px outside their boxes.
