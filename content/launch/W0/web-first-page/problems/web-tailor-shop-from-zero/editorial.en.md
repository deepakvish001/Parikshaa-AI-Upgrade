## The idea

Every page on the web has the same frame. It is short, and you will type or paste it hundreds of times, so it pays to know what each line is for.

## Step by step

**1. Outside.** `<!doctype html>` is not a tag but a message to the browser. Without it, the browser thinks the file is from the 1990s and draws it by old rules. Then `<html lang="en">` opens and holds everything else.

**2. The head.** Four lines about the page:

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rafiq Tailors, Jhansi</title>
<link rel="stylesheet" href="style.css">
```

- `charset` says how letters are saved in the file. Without it, `₹` can turn into strange signs. It comes first, so the browser knows it before it reads any words.
- `viewport` is for phones. Without it, a phone acts like a wide screen and shrinks the whole page.
- `title` names the tab.
- `link` ties the file to `style.css`. `rel` says what that file is, `href` says where it is.

**3. The body.** Only here do things show: one heading, two paragraphs.

## Common mistakes

- **No doctype.** The page looks fine today. The trouble starts later, when a style does something odd and you cannot find out why.
- **No viewport.** You will not see it on a laptop. Try your pages on a phone.
- **The heading in the head.** The browser sees something to show, so it ends the head at once. The lines after it land in the body.
- **The loose lines left behind.** Then every text is there twice, once with tags and once without.

## The whole solution

[[code-tabs]]
