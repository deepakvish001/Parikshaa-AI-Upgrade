## The idea

A menu answers two questions: where can I go, and where am I? The three links answered the first one. The needle on the dial answers the second one, but only for people who see it. `aria-current="page"` answers it for everybody: a screen reader says "Today, link, current page".

## Three tags, three jobs

- `<nav>` says that these links are the way through the site. A screen reader can jump to it, or jump over it.
- `<ul>` and `<li>` say how many ways there are: "list, 3 items". Nobody has to go through all the links to find out.
- `<a>` does the work. It leads to the page.

## The same menu, but not quite

Both pages show the same words in the same order, so people find them without thinking. Only the mark moves:

```html
<!-- index.html -->
<li><a href="index.html" aria-current="page">Today</a></li>
<li><a href="radios.html">Old radios</a></li>

<!-- radios.html -->
<li><a href="index.html">Today</a></li>
<li><a href="radios.html" aria-current="page">Old radios</a></li>
```

The styles look for this attribute: `nav [aria-current="page"]`. So what we see and what is read aloud can never say two different things.

## Common mistakes

- **Only a class.** `class="active"` can paint a needle, but a class is only a name for the styles. Nobody hears it.
- **The menu copied with its mark.** You finish one page, copy the menu to the other, and forget the attribute. Then the page of the radios says you are on `Today`.
- **The new mark added, the old one left.** Two current pages are as bad as none.
- **The mark on the `<li>`.** The person moves from link to link, so the link must carry it.

After each copy, open the page and look at the needle.

## The whole solution

[[code-tabs]]
