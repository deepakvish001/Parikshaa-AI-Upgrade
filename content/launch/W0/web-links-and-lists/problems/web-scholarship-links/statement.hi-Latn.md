Is scholarship page ke links kehte hain `click here`, `read more`, `here` aur `this link`. Jo screen nahi dekh sakta, wo aksar ek program se sirf links sunta hai. "Here, here, read more" se use kuch pata nahi chalta. **`index.html` me har link ko aise shabd do jo akele bhi samajh aayein.** Har `href` waisa hi rahega.

| Step | Purane shabd | Link ke naye shabd |
|---|---|---|
| 1 | `click here` | `See who can apply` |
| 2 | `read more` | `See all the dates` |
| 3 | `here` | `Download the list of papers` |
| 4 | `this link` | `District office website (opens in a new tab)` |

Do links ko aur attributes chahiye:

- **Step 3 ek file save karta hai.** Attribute `download` browser se kehta hai ki `papers.txt` ko dikhao mat, save karo. Uski value save hui file ka naam hai: `scholarship-papers.txt`.
- **Step 4 doosri site par jaata hai.** `target="_blank"` page ko naye tab me kholta hai, isliye form khula rehta hai. `rel="noopener"` bhi jodo: phir naya page us tab ko control nahi kar sakta jahan se wo khula.

Kisi aur page par ye aisa dikhta hai:

```html
<a href="https://example.com/" target="_blank" rel="noopener">Train times (opens in a new tab)</a>
```

Step 1 aur 2 isi site ke page hain: na `target`, na `download`.

Example: step 1 ka link ab `See who can apply` kehta hai aur ab bhi `rules.html` kholta hai.
