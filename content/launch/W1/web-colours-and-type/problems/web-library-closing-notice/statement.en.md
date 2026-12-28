The ward library is closing early this week. Meera has pinned a notice to the door, but every line has the same plain letters, so people walk past it. **In `style.css`, give the three parts of the notice their size, weight, line height and side.** The HTML and `page.css` are fixed.

| Part | Size | Weight | Line height | Side |
|---|---|---|---|---|
| `.title` | `40px` | `800` | 1.1 times the size | centre |
| `.body` | `20px` | `400` | 1.6 times the size | left |
| `.sign` | `18px` | `600` | 1.4 times the size | right |

- The properties are `font-size`, `font-weight`, `line-height` and `text-align`.
- The opening hours, `.hours`, stand inside `.body`. Their size, `30px`, is given; keep it. Their line height must be 1.6 times **their own** size, so that two lines never touch on a phone.
- Both lines of the sign-off, the name and the post, end at the right.
- The small line at the bottom, `.stamp`, stays as it is.
- The values are the same on every screen.

Example: a line of the title is 44 px high, because 40 × 1.1 = 44. A line of the body is 32 px high, and a line of the opening hours 48 px.
