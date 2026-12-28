## The idea

A file has two kinds of readers: the people who visit the page, and the people who work on the file. A comment is for the second kind. The browser reads `<!--`, and from there it shows nothing until it meets `-->`.

It does not matter what is in between. Words, tags, ten whole lines: all of it is skipped.

## Step by step

**1. The two private lines.** The marks go round the whole paragraph, outside its tags:

```html
<!-- <p>Lata: print this on yellow paper.</p> -->
```

**2. The finished line.** Hiding a line for some time like this is called commenting it out. To bring it back, delete both marks and leave the line itself alone.

**3. The note that never ended.** The browser looks for two hyphens and a `>`. With `->` it did not find them, so it read on to the end of the file. The office line and the thanks were lost, though nothing was wrong with them. When the end of a page is missing, look for an open comment just above the gap.

## Common mistakes

- **Deleting in place of hiding.** The page looks the same, but Lata's notes are gone. That is why the dark line counts them.
- **Marks inside the paragraph.** With `<p><!-- … --></p>` the words are hidden and the `<p>` is not. An empty line stays on the notice.
- **Only one mark deleted.** Without its start, the end mark is plain text, and the page prints `-->`.
- **One comment round too much.** From the first private line to the second, it also hides the buckets line in the middle.
- **A secret in a comment.** In most browsers a right click and "View page source" shows the file, comments and all.

## The whole solution

[[code-tabs]]
