**In `index.html`, move the tab's words into `<title>` and set the page language.**

An HTML file has two parts inside `<html>`:

- `<body>`: everything people see.
- `<head>`: facts about the page, for the browser. The tab (the small label at the top of the window) takes its words from `<title>` here:

```html
<head>
  <title>Exam dates - Hill School</title>
</head>
```

A title is plain words with no tags inside.

Do two things:

- **Move the line.** Take `Sunday match - Gully Stars` out of the `<body>`, with its `<p>` tags. Write the same words in one `<title>` in the `<head>`.
- **Say the language.** Give the opening `<html>` tag the attribute `lang="en"`; `en` means English. Screen readers (programs that read pages aloud) and translation use it.

Leave the heading and the three match lines alone.

`tab.js` draws a tab on the page. At the end it shows `Sunday match - Gully Stars`, and the strip under it says `Language: English`.
