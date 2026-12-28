## The idea

A theme is **the same page with a second set of colours**. The button only writes one word on the `<html>` tag. Every rule for the night begins with that word, so it holds while the word is there and is gone when the word is gone. The light colours are never touched.

## Step by step

**1. Tie the rules to the word.** The selector asks for the value, not only for the attribute:

```css
[data-theme="dark"] body { color: #e9e4d6; background-color: #15181d; }
[data-theme="dark"] .card { background-color: #20252d; border-color: #3b4350; }
[data-theme="dark"] .muted { color: #a8aeb8; }
[data-theme="dark"] a { color: #8fc7ff; }
```

With `[data-theme]` alone the rules would also match `light`, and the second press would change nothing.

**2. The parts the browser draws.** Nobody wrote a colour for the fields or the scroll bar. One property asks the browser for its own dark set:

```css
[data-theme="dark"] { color-scheme: dark; }
```

It stands on `<html>`, because the scroll bar of the page belongs to that element. The fields inherit it from there.

**3. The part that must not change.** The note has a yellow background but no text colour of its own. It takes the colour from around it. In the dark that is a pale colour on yellow, which nobody can read. So we give the ink back:

```css
[data-theme="dark"] .note { color: #2b2a26; }
[data-theme="dark"] .note .muted { color: #655f52; }
```

A good habit follows from this: a rule that sets a background should set the text colour too.

## What about the phone's own dark setting?

Many people have chosen dark for their whole phone. A page can ask for that with `@media (prefers-color-scheme: dark)`. Real sites begin with that wish and let a button overrule it. We do not check it here, because the checking browser is always set to light.

## Common mistakes

- **Pale words on the yellow note.** This is the first thing to look for in any dark theme: a light box inside a dark page.
- **White fields on a dark card.** `color-scheme` was forgotten.
- **`color-scheme` on `body`.** The fields follow, but the scroll bar stays white.
- **Changing the light rules.** Then there is no way back.
- **Pure black and pure white.** They shine hard against each other at night. A very dark grey and a warm pale tone are easier on the eyes.

## The whole solution

[[code-tabs]]
