Log eye clinic ki visit ka din ek calendar me chunte hain, par wo khaali hai. **`script.js` likho.** Baaki saari files pakki hain. `visit.js` tumhe `today`, `isOpen(date)`, `monthName(date)` aur `inWords(date)` deta hai.

**Grid.** `#month` mahina dikhata hai, shuru me `today` wala. `#weeks` me har week ka ek `<tr>` hai, Monday se Sunday, utne hi jitne mahine ko chahiye. Ek din `<td role="gridcell">` hai jisme

- uska number hai, aur `aria-label` me `inWords(date)`;
- chune hue din par `aria-selected="true"`, baaki par `"false"`;
- din open na ho to `aria-disabled="true"`.

Mahine ke bahar ki jagahein khaali `<td>` hain, bina role ke.

**`Tab` ka ek hi stop.** Ek din par `tabindex="0"` hai, shuru me `today` par; baaki par `-1`. Ye hamesha wahi din hai jis par aakhri baar focus tha.

| Din par key | |
|---|---|
| `ArrowLeft`, `ArrowRight` | ek din peeche ya aage |
| `ArrowUp`, `ArrowDown` | ek week peeche ya aage |
| `Home`, `End` | usi week ka Monday ya Sunday |
| `Enter`, `Space` | din chunta hai |

Key mahine se bahar le jaaye to grid us mahine par palat jaata hai, aur focus sahi din par hota hai. Keys un dinon par bhi pahunchti hain jo open nahi hain.

**Chunna.** Click din par focus laata hai aur use chunta hai. `#chosen` kehta hai `Your visit: Tuesday, 15 December 2026`. Jo din open nahi hai wo kabhi nahi chunta; purana chunaav rehta hai.

**`#prev` aur `#next`** ek mahina palatte hain aur focus apne paas rakhte hain. `tabindex="0"` wale din ka number wahi rehta hai; chhote mahine me wo aakhri din hota hai: 31 January, phir 28 February.
