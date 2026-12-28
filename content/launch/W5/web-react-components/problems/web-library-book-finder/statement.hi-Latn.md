Library ke page par ek field hai jo kuch nahi dhoondhta. **`finder.tsx` likho**: reader likhta hai, ek book chunta hai, aur wo reserve ho jaati hai. Baaki files fixed hain; field ka label waise hi rakho.

`findBooks(text)` books ka promise deta hai. Chhote text ka jawab lambe text se der me aata hai, aur `atlas` hamesha fail hota hai. **Sirf sabse naya text ginta hai**: purane text ka jawab ya failure kuch nahi badalta.

**List** khuli hai jab text ke liye books mili hon, warna band, search ke waqt bhi.

- Field: `role="combobox"`, `aria-expanded` (`"true"` ya `"false"`), `aria-controls="books"`.
- `#books`: `role="listbox"`, band ho to dikhta nahi.
- Ek book: `role="option"`, id `book-` aur uski id (`book-b3`), title aur writer.
- Active option par `aria-selected="true"` hai, aur field ka `aria-activedescendant` uski id rakhta hai. Koi active na ho to ye attribute hota hi nahi.

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | agla ya pichhla option. Aakhri ke baad koi nahi, phir pehla; upar ki taraf bhi waise hi |
| `Enter` | active book reserve karta hai |
| `Escape` | field khaali karta hai |

Naye text ke saath shuru me koi active nahi hota. Focus field me hi rehta hai, book par click ke baad bhi.

**Reserve karna**, `Enter` ya click se, book ko `<ReservedList books={…} />` me jodta hai aur field khaali karta hai. Reserved book phir bhi milti hai: uske option par `aria-disabled="true"` aur shabd `Reserved` hai, aur use chunne se kuch nahi badalta.

| Kab | `role="status"` kehta hai |
|---|---|
| field khaali | `Type a title or a writer` |
| abhi reserve hui | `Reserved: How Kites Fly` |
| search chal rahi hai | `Searching…` |
| mili | `1 book found`, `3 books found` |
| koi nahi mili | `No book found for zebra` |
| fail | `The search failed. Change the text to try again.` |

Type error ke saath Submit pass nahi hota.

**Example.** `the` likho: 3 books. `ArrowDown`, `Enter`: The Last Ferry reserve ho gayi.
