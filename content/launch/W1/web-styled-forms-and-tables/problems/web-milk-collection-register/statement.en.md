The milk centre corrects its week on a phone: 16 members, 7 days. **Make the register usable in `style.css`.** HTML and `register.js` are fixed.

**The box.** `.box` is at most `420px` high; the register scrolls inside it, both ways. The page never scrolls sideways.

**What stays**

- The heading row stays at the top edge, the member column at the left edge, the corner cell "Member" at both.
- The corner lies above everything: "On top in the corner" always says `Member`.
- Tab and Shift+Tab never lead to a field hidden behind the heading row (`48px` high) or the member column (`128px` wide).

**The rows in `tbody`.** The `tr` and its member cell (`th`) always have the same solid background:

| Row | Background |
|---|---|
| 1st, 3rd, … | `#fff` |
| 2nd, 4th, … | `#e8f5f9` |
| Any with the focus in it | `#ffefb0` |

**The fields.** Each is `80px` wide and `40px` high, numbers on the right. Fields and `.total` cells use `tabular-nums`. A value that is not allowed gets the border colour `#b3261e` and the background `#fde8e6`, but only once the field was left or "Save the week" pressed.

**Example.** Type 65 for Nirmala Kale, Wednesday: her row is yellow. Press "Save the week": the field turns red, since a can holds 40 litres.
