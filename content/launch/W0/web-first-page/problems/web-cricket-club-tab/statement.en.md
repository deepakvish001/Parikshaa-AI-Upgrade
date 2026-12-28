The Gully Stars page has a line at the top that nobody needs there. It was meant for the browser's **tab**: the small label at the very top of the browser window. The tab now shows only a file name.

An HTML file has two parts inside `<html>`:

- `<body>`: everything people see on the page.
- `<head>`: facts about the page, for the browser. The words for the tab go here, in `<title>`:

```html
<head>
  <title>Exam dates - Hill School</title>
</head>
```

A title is plain words, with no other tags inside. It also names the page in bookmarks and search results.

**Do two things in `index.html`:**

- **Move the line.** Take `Sunday match - Gully Stars` out of the `<body>`, with its `<p>` tags. Write the same words in one `<title>` in the `<head>`.
- **Say the language.** Give the opening `<html>` tag the attribute `lang="en"`; `en` is the short code for English. Now a screen reader, a program that reads pages aloud, picks an English voice, and the browser knows when to offer a translation.

Leave the heading and the three match lines alone.

You cannot see your real tab here, so `tab.js` draws one on the page. At the end the drawn tab shows `Sunday match - Gully Stars`, and the strip under it says `Language: English`.
