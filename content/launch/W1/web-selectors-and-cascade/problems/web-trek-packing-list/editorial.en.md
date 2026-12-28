## The idea

A page is a family tree: a tag has a parent, children, and brothers and sisters. You can point at a tag by its place in that family. So the list needs no new classes, and a bag that comes later is styled at once.

## Step by step

**1. Anywhere inside.** Weights stand in items, in inner lists and in a paragraph. Only one thing is common: they are somewhere in a bag. A plain space says that:

```css
.bag em {
  color: rgb(125, 226, 209);
}
```

The guide's `em` is in another section, so it is left out.

**2. One step down.** The inner items are also inside `.list`, only deeper. `>` stops after the first step:

```css
.list > li {
  background-color: rgb(61, 52, 104);
}
```

**3. The very next one.** `h2 + p` colours a paragraph only if it comes right after the heading. In the day bag a list stands between them, so that paragraph keeps its colour.

**4. All that follow.** `.full ~ li` takes every later item of the same list, one or ten. It never looks back, so the items before stay bright.

The weight in "900 g" keeps its own colour, because rule 1 speaks to the `em` itself. The grey is only handed down from the `li` around it.

## Common mistakes

- **A space where `>` belongs.** `.list li` also paints every inner item, box inside box.
- **`+` where `~` belongs.** Only the camera stand turns grey, and the shoes look as if they were packed.
- **`h2 ~ p`.** This colours all the paragraphs after the heading, not just the first.
- **`li em`.** It fits the main bag, but it also colours the guide's list and misses the weight in the day bag's paragraph.

## The whole solution

[[code-tabs]]
