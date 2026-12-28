## The idea

There are two questions here, and it helps to keep them apart. **Which colour does this tag have?** That is decided once, on the words. **Who else wears it?** Border, dot and icon simply copy the words.

## Step by step

**1. Take the seller's colour, or your own.** A custom property is inherited, so `--tag` on a shop reaches every tag inside, and a nearer one replaces it. The second value in `var()` is used where nothing arrives:

```css
.tag {
  color: var(--tag, #4b5563);
}
```

The question "is there a value?" is asked at the tag, at the last moment. That is why it is right for the shop, the parcel and the tag, without a rule for each.

**2. Let the rest follow the words.** `currentColor` means "the text colour of this element":

```css
.tag { border-color: currentColor; }
.dot { background: currentColor; }
.tag svg { stroke: currentColor; }
```

The dot and the icon have no `color` of their own. They inherit it from the tag, so `currentColor` is the colour of the words there too.

**3. See what you got for nothing.** `page.css` paints the words of a returned parcel red. It knows nothing of dots and icons, yet they turn red as well, because they never asked for `--tag`. They asked for the words.

## Why `initial` matters

For a custom property, `--tag: initial` means "no value here", even when the shop outside has one. Then `var()` goes to its fallback. A parcel can step out of its shop's colour, and no extra class is needed.

## Common mistakes

- **The default on `:root`.** `:root { --tag: #4b5563; }` looks the same until parcel 203. There the variable has no value, `var(--tag)` has no fallback, and the words take the ink of the label.
- **The default on `.tag`.** A value set on the element itself beats every inherited one. The shop's colour never gets in.
- **The variable in four places.** Then the four agree only while the colour comes from `--tag`. A returned parcel gets red words in a green border.
- **No fallback.** The declaration is not skipped: `color` becomes the inherited colour. On the dark blue label that is pale text on pale paper.

## The whole solution

[[code-tabs]]
