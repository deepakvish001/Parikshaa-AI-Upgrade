## The idea

Until now a selector said what an element **is**. These helpers let it say what it is **not**, what is **inside** it, and how **heavy** it should be. No script has to add or remove a class.

## Step by step

**1. Everyone but the vacant flats.** `.flat:not(.vacant)` leaves them alone, so there is no look to put back later.

**2. Paid.** Read `.flat:has(:checked)` as "a flat with a ticked box inside". The part before the colon gets the style, not the box:

```css
.flat:has(:checked) {
  background-color: rgb(214, 238, 221);
}
```

`:not`, `:is` and `:has` weigh as much as the heaviest selector in their brackets. So this rule and the white one weigh the same, 2 classes each, and the later one wins. Write the green rule below.

**3. Three places, one rule.** `:is(.wing, .notice, .help) h2` is short for three selectors with a comma between them. Both ways are right.

**4. A link rule that gives way.** Compare the weights:

| Selector | Classes | Tags |
|---|---|---|
| `.board a` | 1 | 1 |
| `.pay` | 1 | 0 |
| `:where(.board) a` | 0 | 1 |

`.board a` beats `.pay`, and the button gets blue words on red. `:where` chooses the same links but counts as nothing, so `.pay` and `.receipt` win. It still beats the plain `a` in `base.css`: the weight is equal, and `style.css` comes later.

## Common mistakes

- **`[checked]` for `:checked`.** The first reads the HTML as written, the second the box as it is now. They differ after the first click.
- **`.wing:has(:checked) .flat`.** One paid flat makes the whole wing green. Put the condition on the thing that changes.
- **`.flat { … }` for the white.** It comes after `base.css`, so vacant flats turn white too.

## The whole solution

[[code-tabs]]
