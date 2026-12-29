**In `index.html`, mark the quote, the work's name and the other languages.** Now a screen reader says all of it in an English voice.

- `<blockquote>` holds somebody else's words. Who said them stands **outside**, after it.
- `<cite>` holds the name of a work (a book, a film), never of a person.
- `lang` works on every tag, not only on `<html>`. The codes: `hi` Hindi, `mr` Marathi, `en` English.
- `<span>` has no meaning. Use it when a few words need an attribute and have no tag of their own.

1. Put the two `<p>` of the slate into one `<blockquote lang="hi">`.
2. Leave the line with class `speaker` after it, and put `<cite>` around `Stories of Our Well`.
3. In the second line of the slate, put a `<span>` with the right `lang` around `One pot, one turn.`
4. Do the same for the driver's three Marathi words, after `added in Marathi:`, and for the well's Hindi name, the two words before `, the sweet well`.

A full stop outside your pieces stays outside. All words stay.

```html
<blockquote lang="fr"><p>Petit à petit.</p></blockquote>
<p>My teacher, in the play <cite>The Honest Thief</cite></p>
<p>We say <span lang="fr">merci</span> to him.</p>
```
