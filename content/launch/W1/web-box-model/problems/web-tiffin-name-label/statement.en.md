The name labels on the school tiffins have no room to breathe: the words touch the edge of the paper, and the paper runs from one edge of the tin to the other.

Every tag on a page is a **box** made of four parts, from the inside out:

1. the **content**: here, the words
2. `padding`: space inside the border; the box's background fills it
3. `border`: a line around the padding
4. `margin`: space outside the border; what lies behind the box shows there

**Give every `.label` these three in `style.css`:**

| Property | On all four sides |
|---|---|
| `padding` | `16px` |
| `border` | `4px` thick, `solid`, `rgb(178, 38, 30)` |
| `margin` | `20px` |

- One length holds for all four sides. `px` is a pixel, a tiny step on the screen.
- `border` takes three values in one line, with a space between them: how thick, what kind of line, which colour. `solid` is an unbroken line.
- **Bring the water bottles** adds more labels. They look the same.
- The tins, and the words' own sizes, stay as they are.

For example, "Asha Kulkarni" stands 16px away from a red line, and 20px of steel shows around that line.
