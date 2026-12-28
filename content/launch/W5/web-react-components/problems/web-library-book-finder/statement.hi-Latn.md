Library ka field abhi kuch nahi dhoondhta. **`finder.tsx` likho**: reader likhta hai, ek book chunta hai, aur wo reserve ho jaati hai. Baaki files fixed hain; label waise hi rakho.

`findBooks(text)` books ka promise deta hai. Ek letter ka jawab 2 second baad aata hai, lambe text ka bahut jaldi, aur `atlas` 2 second baad fail hota hai. **Sirf sabse naya text ginta hai**: purana jawab ya failure kuch nahi badalta. Locked button `Slow answers now` raaste ki har cheez le aata hai, sabse purani aakhir me.

**List** tabhi khuli hai jab text ke liye books mili hon.

- Field: `role="combobox"`, `aria-controls="books"`, `aria-expanded` `"true"` ya `"false"`.
- `#books`: `role="listbox"`.
- Ek book: `role="option"`, `book-b3` jaisi id, title aur writer.
- Active option par `aria-selected="true"` hai, aur field ka `aria-activedescendant` uski id hai. Koi active na ho to ye attribute hota hi nahi.

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | agla ya pichhla option; aakhri aur pehle ke beech koi nahi aata hai |
| `Enter` | active book reserve karta hai |
| `Escape` | field khaali karta hai |

Naye text ke saath shuru me koi active nahi hota. Focus field me hi rehta hai, click ke baad bhi.

**`Enter` ya click** book ko `<ReservedList books={…} />` me jodta hai aur field khaali karta hai. Reserved book phir bhi milti hai, `aria-disabled="true"` aur shabd `Reserved` ke saath; use chunne se kuch nahi badalta.

**`role="status"`** kehta hai

- field khaali: `Type a title or a writer`
- abhi reserve hui: `Reserved: The Last Ferry`
- search chal rahi hai: `Searching…`
- mili: `1 book found`, `3 books found`
- koi nahi mili: `No book found for zebra`
- fail: `The search failed. Change the text to try again.`

Type error ke saath Submit pass nahi hota.

**Example.** `river` likho: 2 books. `Slow answers now` `r` ka jawab laata hai: ab bhi 2 books.
