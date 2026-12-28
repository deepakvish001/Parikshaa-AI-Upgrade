## The idea

A tag says **what** a text is. All five rows are paragraphs, so the tag alone cannot say that one of them is late. An attribute adds that one fact to one element, and the words on the board stay the same.

## Step by step

**1. The shape.** Name, equals sign, value in quotes. The quotes show where the value begins and ends. It goes into the opening tag, after the tag's name and a space:

```html
<p class="cancelled">07:05 Tulsi Intercity to Indore</p>
```

**2. The group.** `class` is a name that you or a teammate choose. Here `style.css` has rules for `on-time`, `late` and `cancelled`. Two trains may share one value; that is just what a group is for. The word at the end of the row also comes from the styles, so a person who cannot tell the colours apart is not lost.

**3. Two attributes.** They stand one after the other in the same tag, with a space between them. Their order does not matter. Each has its own pair of quotes.

A browser normally shows a `title` only when the mouse rests on the element. On a phone there is no mouse, so never put something important only there. This board prints it for everyone.

## Common mistakes

- **`on time` in place of `on-time`.** In a `class` a space parts two names. The browser now sees the groups `on` and `time`, and neither has a style. It gives no error.
- **A quote that is not closed.** The value runs on up to the next quote and eats the attribute after it.
- **The attribute in `</p>`.** A closing tag only closes. What else is in it is thrown away.
- **Another spelling.** `Late` and `late` are two different names here.

## The whole solution

[[code-tabs]]
