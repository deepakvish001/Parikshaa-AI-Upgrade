## The idea

A website is a folder of files. Each page is one file, and a link is only the name of another file. When you press `See the fees`, the browser looks for a file named exactly `fees.html`. If it is there, it opens. If not, there is nothing to show.

## Step by step

**1. The file.** Many web servers treat `Fees.html` and `fees.html` as two different files, and a space in a name makes a messy address. So keep one habit for every file: small letters, a hyphen in place of a space.

**2. A frame of its own.** The new page knows nothing about the first one. It does not get its styles or its language from there. So it needs the whole frame again. Copying is fine, but the title must change: with both pages open, two tabs with the same name help nobody.

**3. The icon.** `rel` says what the file is for, `href` says which file:

```html
<link rel="icon" href="icon.svg">
```

You know `<link>` from the styles. Only the word in `rel` is new. Browsers show the icon on the tab and in bookmarks.

**4. The description.** One honest sentence about the page. A search engine may show it under the title, and it helps people to choose. It may also pick another text from your page.

## Common mistakes

- **Only the three texts in the new file.** The page opens, but white and plain, because nothing ties it to `style.css`.
- **The old title left in the copy.** You will not see it on the page. Look at the tab.
- **A wrong name in `href`.** `icon.png` is not `icon.svg`. The browser says nothing and shows no picture.
- **The description written in the body.** Then it is one more line on the page, and not a description.

## The whole solution

[[code-tabs]]
