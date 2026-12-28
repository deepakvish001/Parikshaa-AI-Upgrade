Tapti Hostel ka reading room raat 2 baje tak khula hai, aur uska safed page raat me aankhon ko chubhta hai. "Night colours" button pehle se hai: wo `<html>` tag par `data-theme="dark"` lagata hai. Doosri baar dabane par `data-theme="light"` lagta hai. **`style.css` me raat ke rang likho.** HTML aur script pakke hain.

Jab tak theme `dark` hai:

| Hissa | Rang |
|---|---|
| page, `body` | `#15181d` |
| page ka text | `#e9e4d6` |
| `.card` | `#20252d` |
| `.card` ka border | `#3b4350` |
| halki lines, `.muted` | `#a8aeb8` |
| links | `#8fc7ff` |

- Form ke fields aur page ke scroll bar par hamare koi rang nahi hain. Browser unhe apne dark rangon me banaye.
- Peela `.note` kaagaz ka tukda hai, isliye dono themes me ek jaisa dikhta hai: kaagaz `#ffe48f`, shabd `#2b2a26`, uski `.muted` line `#655f52`.

Pehli baar dabane se pehle, aur har doosri baar ke baad, saare rang wahi light wale hain jo diye hue hain.

**Example:** button ek baar dabao: dark page, halke shabd, dark fields, aur gehre shabdon wala ek peela note. Phir dabao: sab waisa hi jaisa shuru me tha.
