## The idea

Read only the links of a page, one after the other, without the text round them. That is how many people move through a page: with a screen reader's list of links, with the Tab key, or by a quick look. If each link still tells where it goes, the words are right.

## Step by step

**1. The words.** `See who can apply` needs no sentence before it. The old words `click here` tell what the hand does, not what the person gets.

**2. The file.** `download` turns "open" into "save":

```html
<a href="papers.txt" download="scholarship-papers.txt">Download the list of papers</a>
```

The `href` is the file's name on the site. The value of `download` is its name on the visitor's phone. There `papers.txt` would say little a month later. It works for files of your own site.

**3. The other site.** `target="_blank"` means a new tab. `rel` tells how the two pages stand to each other: with `noopener` the new page cannot send your tab somewhere else. Today's browsers do this by themselves for `_blank`, but older ones do not, so it is good to write it. `rel="noopener noreferrer"` is right too; it also hides which page the visitor came from.

A new tab is a surprise, because the Back button does nothing there. So say it in the words: `(opens in a new tab)`.

## Common mistakes

- **Only `here` is the link, and good words stand beside it.** The list of links still says "here". Put the words inside `<a>`.
- **A new tab for everything.** Then a phone fills with tabs. Pages of your own site open in the same one.
- **`target` without `rel`.** It looks the same, so nobody notices.
- **`download` without a name.** The file is saved, but as `papers.txt`.

## The whole solution

[[code-tabs]]
