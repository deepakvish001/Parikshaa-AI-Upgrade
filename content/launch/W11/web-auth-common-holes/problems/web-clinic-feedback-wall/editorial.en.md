## The idea

`wall.js` builds the page by joining texts. The browser gets one long text and cannot know which part we wrote and which part a patient typed. If a patient types a tag, it is a tag. If it is a `<script>`, it runs on the screen of **everyone who opens the wall**, with their login and their rights. This hole is called **cross-site scripting** (XSS).

The cure is not to forbid characters, but to write them so that HTML shows them and does not obey them. That is called **escaping**.

## Step by step

**1. One function, one pass.**

```js
const CODES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const safe = (text) => text.replace(/[&<>"']/g, (char) => CODES[char]);
```

Each character is looked at once. With five calls of `replaceAll`, the `&` must come first, or the `&` of `&lt;` becomes `&amp;lt;` and the reader sees codes.

**2. Everywhere a person's text goes in.** The name stands twice: in the heading and in `aria-label="…"`. Inside an attribute the dangerous character is the quote, because it ends the attribute. The search is easy to forget: it is never stored, but it comes back into `value="…"`, and anybody can send somebody a link with `?q=…`.

**3. The link needs a second rule.** `javascript:void(0)` has none of the five characters, so escaping does not change it. But a link that starts with `javascript:` runs code when it is clicked. So say what is **allowed**:

```js
URL.canParse(text) && ["http:", "https:"].includes(new URL(text).protocol)
```

`URL` reads the address as the browser does: capitals and a space in front do not fool it. The address is still escaped after that.

## Common mistakes

- **Removing `<script>` only.** Many other tags and attributes can run code, and an honest `<b>` breaks the page too.
- **A list of forbidden beginnings.** `JavaScript:` and `data:` walk past `startsWith("javascript:")`.
- **Escaping before saving.** The store should hold what was typed. A letter or a phone app needs other rules than HTML. Escape on the way out.

At work a template engine or React escapes for you; its door for raw HTML (`dangerouslySetInnerHTML`) brings the hole back. A `Content-Security-Policy` is a good second wall, and comes later in this chapter.

## The whole solution

[[code-tabs]]
