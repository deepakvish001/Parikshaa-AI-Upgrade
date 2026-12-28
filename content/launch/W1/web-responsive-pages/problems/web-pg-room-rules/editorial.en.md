## The idea

The starter was drawn for one text at one size. Real text is longer, and many readers make it bigger. So a box must not fix what only the text can know. Three small habits do the whole job: **a smallest height, sizes that follow the reader, and long words that may break**.

## Step by step

**1. Let long words break.** A browser breaks lines at spaces, and in a link also at a few signs such as `-` and `?`. The station name has none of them:

```css
.notice { overflow-wrap: anywhere; }
```

It is a last way out. A word first moves to a new line, and breaks only if it does not fit there either. So ordinary words stay whole. The value is inherited, so the links and the buttons get it too. The `nowrap` rules must go, or no line may break at all.

**2. A smallest height, not a fixed one.**

```css
.badge { min-height: 28px; font-size: .875em; }
.btn { min-height: 44px; font-size: 1em; }
```

With `height: 44px` the box stays 44 px and the second line falls out. With `min-height` it is 44 px for a short text and grows for a long one.

**3. Sizes in `em`.** `.875em` means 0.875 times the text around it: 14 px for Asha, 28 px for Meera. `14px` is 14 px for both.

## `anywhere` or `break-word`

Both break a long word in the same way. The difference shows in a flex or grid row. Such a child does not get smaller than its longest piece. `break-word` still counts the whole email as one piece, so the box stays too wide. `anywhere` counts it as breakable, so the box can shrink. With `break-word` you write one more line:

```css
.contact-text { min-width: 0; }
```

## Real readers

Meera's box stands for a real setting: a bigger text size in the browser. It changes what `1rem` means, so `em` and `rem` follow it and `px` does not. The accessibility rules (WCAG) ask that text can grow to 200% with nothing lost.

For long ordinary words there is also `hyphens: auto`. It breaks between syllables and adds a hyphen, but it needs the right `lang` on the page and a browser that has a word list for that language.

## Common mistakes

- **`word-break: break-all`.** It breaks at the end of any line, so "kitchen" may become "kitc" and "hen".
- **`overflow-wrap: break-word` alone.** The station name is fine, but the email in the flex row still runs out.
- **Text in `px`.** The boxes grow, but the badges and buttons stay small for the reader who needs them big.
- **A bigger fixed height.** It is right on the laptop where you measured it, and one line short on a phone.

## The whole solution

[[code-tabs]]
