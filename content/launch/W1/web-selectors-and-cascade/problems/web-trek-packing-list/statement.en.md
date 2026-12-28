Twelve friends share one packing list, but it is hard to read: lists inside lists, all in one colour. The HTML is fixed. What sets the tags apart is **where they stand**:

- `A B`: every B inside A, at any depth
- `A > B`: a B directly inside A
- `A + B`: a B right after A, with the same parent
- `A ~ B`: every B later than A, with the same parent

**Write four rules in `style.css`:**

| Who | Property | Value |
|---|---|---|
| weights: `em` anywhere in a `.bag` | `color` | `rgb(125, 226, 209)` |
| main items: `li` directly in a `.list` | `background-color` | `rgb(61, 52, 104)` |
| the paragraph right after an `h2` | `color` | `rgb(255, 200, 130)` |
| every item after `.full` in its list | `color` | `rgb(180, 171, 210)` |

- An `em` in the guide's tips is no weight.
- Items of inner lists get no background.
- A paragraph with something between it and the `h2` does not change.
- `.full` and the items before it keep their colour.
- **Add the day bag** brings a second bag, same rules.

For example, the camera stand and the shoes turn grey, but "900 g" keeps its weight colour.
