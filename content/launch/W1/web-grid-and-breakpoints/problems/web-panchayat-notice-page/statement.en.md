**In `style.css`, lay out the page.** The HTML is fixed: `.page` holds five regions, `.top`, `.water`, `.notices`, `.contacts` and `.foot`, in this order.

**Below `800px`** all five stand one below the other, in this order.

**From `800px` on** the page follows this map, with three equal columns:

```
+----------+----------+----------+
| top      | top      | water    |
+----------+----------+          |
| notices  | notices  | water    |
+----------+----------+----------+
| contacts | foot     | foot     |
+----------+----------+----------+
```

- A region written in two boxes covers both and the space between them. So `.water` is as tall as `.top` and `.notices` together.
- Each region fills its place in the map.
- The space between regions is `16px` on every width, with none at the outer edges of `.page`.
- The page never scrolls sideways from 320 px up.

The greatest width of `.page` (`1136px`) and its padding are given; keep them.

**Example:** at 1280 px each column is `368px` wide. The header is `752px` wide, the water box `368px`. At 799 px the page is still in one column.
