**Repair `wall.js` so that whatever people type is shown as text and never becomes part of the page.** Today one patient's `Tom & Jerry <3 "good"` breaks the page. The other files are given. Keep the markup, and change only how typed text goes into it.

**1. Text stays text.** In everything a person typed (name, words, web page, search), wherever it stands on the page, write these five characters as codes:

| Typed | `&` | `<` | `>` | `"` | `'` |
|---|---|---|---|---|---|
| In the HTML | `&amp;` | `&lt;` | `&gt;` | `&quot;` | `&#39;` |

The browser turns the codes back, so readers see just what was typed.

**2. A link only for a web address.** The field `site` may hold anything.

- A whole address with `http` or `https`: a link, as now.
- Anything else, such as `leela-sweets.example` or `javascript:void(0)`: the same text, without an `<a>`.

**Example.** The words above must stand in the HTML as

```html
<p>Tom &amp; Jerry &lt;3 &quot;good&quot;</p>
```

`GET /` shows the wall, `GET /?q=knee` searches it, and `POST /words` adds to it. The store keeps the words as they were typed. You may use `express`. The server listens on `process.env.PORT`.
