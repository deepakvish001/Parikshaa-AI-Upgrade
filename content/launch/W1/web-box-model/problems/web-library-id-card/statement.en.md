The village library puts its reader cards into plastic covers that are exactly 280px wide. The rule already says `width: 280px`, yet no card fits: a student's card comes out 316px wide, a teacher's 340px, a senior reader's 352px. The fields of the form have the same trouble: `width: 100%`, and yet they stick out on the right.

What `width` counts is decided by a property, `box-sizing`. It has two values:

- `content-box`, the default: `width` is the content alone. Padding and border are added on top.
- `border-box`: `width` is everything from border to border. The content gets what is left.

**Repair both rules in `style.css`:**

- Every `.card` is `280px` wide in all, with its border.
- Every `.field` begins and ends exactly where the form around it does.
- Each kind of card has its own padding and border. They stay as they are, and so do those of the fields.
- **Make the guest card** adds a new kind of card and one more field, with other padding and border. They must fit too.
- On a phone 320px wide, nothing scrolls sideways.

For example, the teacher's card keeps its 24px of padding and its 6px border, and is still 280px wide.
