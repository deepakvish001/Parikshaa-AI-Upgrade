The village office at Sonpur has an ordinary HTML page with two empty boxes. React should fill just these two. **Write `start.js`, the file that starts React.** The other files are fixed.

- Import `createRoot` from `"react-dom/client"` and `createElement` from `"react"`.
- `createRoot(element)` takes an element of the page and gives a root. `root.render(...)` draws into that element and **replaces everything inside it**. Each root shows one thing.

Write no tags in this file: neither `</` nor `/>` may stand in it. A tag is only a short form: `<p className="big">Hello</p>` turns into `createElement("p", { className: "big" }, "Hello")`: the type, the attributes (`null` for none), then what stands inside, one after the other. For a component the type is the function itself, without quotes.

1. **`#hours-box`** shows the component `OfficeHours`, the default export of `office-hours.jsx`.
2. **`#notice-box`** shows a `p` with the class `notice`. Inside it stand the text `Ration card camp on Friday ` and then a `strong` with `11 am`.

The headings, the texts around the boxes and the boxes themselves stay on the page.

**Example.** The left box says `Monday to Friday 10 am to 5 pm`; press `Show Saturday` and it says `Saturday 10 am to 1 pm`. The right box says `Ration card camp on Friday 11 am`, with the time in red.
