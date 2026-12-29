**Teen hostel block buttons ke asli tabs banao, `index.html` aur `script.js` me.** Diye ids, classes, texts wahi; `style.css` pakka.

**Naam aur roles**

- `.tabs` `role="tablist"`, naam `Hostel blocks` (`aria-label`).
- Har button `role="tab"`, aur `aria-controls` me panel id: `tab-kaveri` `panel-kaveri` ko, aage aise hi.
- Har panel `role="tabpanel"`, naam `aria-labelledby` se apne tab se.

**Ek khula block**

- Shuru me `Kaveri`. Sirf khule tab ka panel.
- Khule tab par `aria-selected="true"`, baaki do `aria-selected="false"`.
- Tab click se khulta hai.

**Tab par focus ho to**

| Key | Kholo aur focus |
|---|---|
| `ArrowRight` | agla; aakhri ke baad pehla |
| `ArrowLeft` | pichhla; pehle se pehle aakhri |
| `Home` | pehla |
| `End` | aakhri |

- `Tab` key tabs par ek hi baar rukti hai: khule tab, phir khule panel ka link. To khule tab par `tabindex="0"` ya kuch nahi, baaki `tabindex="-1"`.
