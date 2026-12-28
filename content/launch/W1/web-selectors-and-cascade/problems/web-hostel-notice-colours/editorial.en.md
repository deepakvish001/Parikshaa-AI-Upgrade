## The idea

A CSS rule is one sentence: **who, and what changes**. The simplest way to say who is the name of a tag. The browser then finds every such tag for you, so three short rules are enough for the whole board.

## Step by step

**1. Take the headings.** Copy the shape of the finished rule and change the two parts that differ, the tag and the value:

```css
h2 {
  color: rgb(15, 94, 89);
}
```

The name stands alone, without `<` and `>`. All three headings change at once, because the rule speaks of a kind of tag, not of one place.

**2. Take the important words.** The same shape again, now with `strong`. The tag sits inside a paragraph, and that does not matter: the rule looks at the tag's name, not at what is around it.

**3. Take the times.** Here only the property is new:

```css
time {
  background-color: rgb(255, 224, 130);
}
```

`background-color` paints the area behind the text, and the letters keep their colour.

**4. Press the button.** The second notice arrives later, with a time in a heading and an important word in a list. It is coloured at once. A rule is not used up: it holds for every tag that joins the page.

## Common mistakes

- **A dot before the tag.** `.strong` looks for something else, a class with that name. A tag's name has nothing before it.
- **A missing `}`.** The browser thinks the next rule still belongs inside the first one, so the next rule seems not to work. Give each rule both braces.
- **`color` for the yellow.** That turns the letters yellow, and nobody can read them on cream paper.
- **`p time`.** This finds only times inside a paragraph, and misses the ones in a list or a heading.

## The whole solution

[[code-tabs]]
