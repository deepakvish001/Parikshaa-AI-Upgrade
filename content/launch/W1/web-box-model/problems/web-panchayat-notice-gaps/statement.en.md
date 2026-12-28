The panchayat clerk gave each notice `20px` of margin above and below, expecting `40px` between two. The page shows less, and headings stick to the paper's edge. **Repair the gaps in `style.css`.** The HTML and `base.css` are locked.

What you need: when two margins meet one above the other, they do not add up; **only the larger one stays**. They meet

- between neighbours, and
- between a box and its first or last child, if no padding, border or text stands between them. The child's margin then comes out of the box.

`display: flow-root` on a box also keeps its children's margins inside.

| From | To | Gap |
|---|---|---|
| a notice | the next notice | `40px` |
| the top edge of the paper | the heading | `24px` |
| the heading | whatever comes next | `8px` |
| a paragraph or list | the next paragraph or list | `16px` |
| the last line | the bottom edge of the paper | `24px` |

The `28px` of padding at the left and right stays. "Show older notices" adds more, and some begin or end with a list. The table holds for every notice.

Example: the tabs are `24px` high. So the heading begins exactly where the yellow tab ends.
