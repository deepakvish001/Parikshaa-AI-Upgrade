**`index.html` me har link ko aise shabd do jo akele samajh aayen.** Abhi wo `click here`, `read more`, `here` aur `this link` kehte hain. Har `href` wahi rahega.

| Step | Purane shabd | Link ke naye shabd |
|---|---|---|
| 1 | `click here` | `See who can apply` |
| 2 | `read more` | `See all the dates` |
| 3 | `here` | `Download the list of papers` |
| 4 | `this link` | `District office website (opens in a new tab)` |

Do links ko aur attributes chahiye:

- **Step 3 file save karta hai.** `download` browser se kehta hai ki `papers.txt` dikhao mat, save karo. Uski value save hui file ka naam hai: `scholarship-papers.txt`.
- **Step 4 doosri site par jaata hai.** `target="_blank"` use naye tab me kholta hai, isliye form khula rehta hai. `rel="noopener"` bhi jodo: phir naya page purane tab ko control nahi kar sakta.

```html
<a href="https://example.com/" target="_blank" rel="noopener">Train times (opens in a new tab)</a>
```

Step 1 aur 2 isi site ke pages hain: na `target`, na `download`.

Example: step 1 ka link ab `See who can apply` kehta hai aur ab bhi `rules.html` kholta hai.
