**Clinic visit calendar ke liye `script.js` likho.** Baaki files pakki. `visit.js` `today`, `isOpen(date)`, `monthName(date)`, `inWords(date)` deta hai.

**Grid.** `#month` mahina, shuru me `today` ka. `#weeks` me har week ka `<tr>`, Monday se Sunday, zaroorat jitne. Din `<td role="gridcell">`:

- number, aur `aria-label` `inWords(date)`;
- chune din par `aria-selected="true"`, baaki `"false"`;
- open na ho to `aria-disabled="true"`.

Mahine ke bahar khaali `<td>`, bina role.

**`Tab` ka ek stop.** Ek din `tabindex="0"`, shuru me `today`; baaki `-1`. Hamesha aakhri focus wala din.

| Din par key | |
|---|---|
| `ArrowLeft`, `ArrowRight` | ek din peeche/aage |
| `ArrowUp`, `ArrowDown` | ek week peeche/aage |
| `Home`, `End` | us week ka Monday/Sunday |
| `Enter`, `Space` | din chuno |

Key mahine se bahar jaaye to grid us mahine par, sahi din par focus. Band dinon tak bhi keys pahunchein.

**Chunna.** Click focus deta aur chunta hai. `#chosen` `Your visit: Tuesday, 15 December 2026`. Band din kabhi na chune; purana rahe.

**`#prev`/`#next`** ek mahina palte, focus apne paas. `tabindex="0"` din ka number wahi; chhote mahine me aakhri din: 31 January, phir 28 February.
