The cook at Kaveri mess painted a cheerful Sunday menu, and nobody can read it. The painted backgrounds are dry and must stay. **Give each part a text colour in `style.css` that can be read.** Use only the eight paints below, with exactly these codes.

| Paint | Code | Paint | Code |
|---|---|---|---|
| Cream | `#fff8ec` | Mint | `#124f37` |
| Turmeric | `#f2b632` | Tea | `#7f5034` |
| Cashew | `#e6d3b1` | Jamun | `#46203f` |
| Chilli | `#b02a20` | Tamarind | `#2b1a12` |

Contrast is a number from 1 (text and background are the same) to 21 (black on white).

- The big `.title` needs at least 3 against its background.
- All other text is small and needs at least 4.5: `.date`, `.breakfast`, `.lunch`, `.dinner`, `.price` and `.notice`.
- Every word in a meal is readable, its heading and hours too. The `.price` tags have a pale background of their own, in all three meals.
- The backgrounds in `base.css` do not change.

Often several paints are right; take the one you like. The contrast meter beside the menu measures your colours.

Example: Cream on the orange `.notice` gives 2.3, so it is too weak. Tamarind gives 6.6 there and is fine.
