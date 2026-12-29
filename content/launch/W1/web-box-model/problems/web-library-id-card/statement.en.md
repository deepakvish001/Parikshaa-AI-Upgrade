**Repair both rules in `style.css`** so that cards and fields fit. The rule says `width: 280px`, yet a student's card is 316px wide, a teacher's 340px, a senior reader's 352px. The fields have `width: 100%` and still stick out on the right.

`box-sizing` decides what `width` counts:

- `content-box`, the default: the content alone. Padding and border are added on top.
- `border-box`: everything from border to border.

The result must be:

- Every `.card` is `280px` wide in all, with its border.
- Every `.field` begins and ends exactly where the form around it does.
- Each kind of card keeps its own padding and border, and so do the fields.
- **Make the guest card** adds a new kind of card and one more field, with other padding and border. They must fit too.
- On a phone 320px wide, nothing scrolls sideways.

For example, the teacher's card keeps its 24px of padding and its 6px border, and is still 280px wide.
