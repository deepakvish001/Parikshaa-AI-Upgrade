Hostel ka page teenon blocks ek saath dikhata hai, aur upar ke teen buttons kuch nahi karte. **`index.html` aur `script.js` me inke asli tabs banao.** Diye hue ids, classes aur texts waise hi rakho; `style.css` taiyaar aur pakka hai.

**Naam aur roles**

- `.tabs` par `role="tablist"` hai aur uska naam `Hostel blocks` hai (`aria-label`).
- Har button par `role="tab"` hai, aur `aria-controls` me uske panel ki id: `tab-kaveri` `panel-kaveri` ko control karta hai, aur aise hi aage.
- Har panel par `role="tabpanel"` hai, aur wo apna naam `aria-labelledby` se apne tab se leta hai.

**Ek khula block**

- Page khulte hi `Kaveri` khula hai. Sirf khule tab ka panel dikhta hai.
- Khule tab par `aria-selected="true"` hai aur baaki do par `aria-selected="false"`.
- Kisi tab par click use kholta hai.

**Keys, jab focus kisi tab par ho**

| Key | Kise kholti aur focus karti hai |
|---|---|
| `ArrowRight` | agla tab; aakhri ke baad pehla |
| `ArrowLeft` | pichhla tab; pehle se pehle aakhri |
| `Home` | pehla tab |
| `End` | aakhri tab |

- `Tab` key tabs par sirf ek baar jaati hai: wo khule tab par pahunchti hai, aur wahan se khule panel ke link par. Isliye khule tab par `tabindex="0"` hai ya kuch nahi, aur baaki do par `tabindex="-1"`.
