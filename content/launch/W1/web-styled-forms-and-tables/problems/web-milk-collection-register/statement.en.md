**Make the register usable in `style.css`.** HTML and `register.js` are fixed. It holds 16 members and 7 days.

**Box.** `.box` is at most `420px` high; the register scrolls inside it, both ways. The page never scrolls sideways.

**What stays**

- The heading row stays at the top edge, the member column at the left edge, the corner cell "Member" at both.
- The corner lies above everything: "On top in the corner" always says `Member`.
- Tab and Shift+Tab never lead to a field hidden behind the heading row (`48px` high) or the member column (`128px` wide).

**Rows in `tbody`.** The `tr` and its member cell (`th`) always have the same solid background:

| Row | Background |
|---|---|
| 1st, 3rd, … | `#fff` |
| 2nd, 4th, … | `#e8f5f9` |
| Any with focus in it | `#ffefb0` |

**Fields.** Each is `80px` wide and `40px` high, numbers on the right. Fields and `.total` cells use `tabular-nums`. A value not allowed gets border colour `#b3261e` and background `#fde8e6`, but only once the field was left or "Save the week" pressed.

**Example.** Type 65 for Nirmala Kale, Wednesday: the row is yellow. Press "Save the week": the field turns red, since a can holds 40 litres.
