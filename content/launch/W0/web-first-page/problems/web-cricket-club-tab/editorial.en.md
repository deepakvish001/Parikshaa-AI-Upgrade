## The idea

Think of a parcel. The body is what is inside. The head is the label on the box: who it is for, what it is. Nobody unpacks the label, but without it the parcel gets lost.

The browser puts everything in `<body>` on the page. It uses what is in `<head>` for its own work, and the title is the best known part of it.

## Step by step

**1. Move the words.** The same words do two different jobs in two places. In a `<p>` in the body they are a line to read. In the head they are the name of the page:

```html
<title>Sunday match - Gully Stars</title>
```

With ten tabs open, people see only the first few words. So the special part comes first, and the name of the club after it.

**2. Say the language.** `lang="en"` stands on `<html>`, because that element holds everything else. A computer sees only letters. A screen reader with a Hindi voice would read English words by Hindi rules, and nobody would understand it. A page in Hindi gets `lang="hi"`.

## Common mistakes

- **Copying in place of moving.** The tab is right, but the line still stands above the match.
- **A `<title>` in the body.** Browsers are kind and often use it anyway, so the mistake cannot be seen. Its place is the head, and other programs look only there.
- **Tags inside the title.** `<title><p>…</p></title>` prints the tags on the tab as plain letters.
- **`lang="english"`.** The value is a code from a fixed list. A full word is not on it, so nobody can use it.
- **Mixing up `<title>` and `<h1>`.** The title names the page from outside, the heading names it on the page. Every page needs both.

## The whole solution

[[code-tabs]]
