**`index.html` me in tukdon par tags lagao.** Abhi grahak ko `₹1,200 ₹950` dikhta hai aur samajh nahi aata ki kaunsa dena hai.

- `<del>`: ye **ab sach nahi**.
- `<ins>`: ye **uski jagah** aaya.
- `<mark>`: **abhi ye dekho**, jaise highlighter se.
- `<small>`: **side note**, jaise sale ki sharten.

CSS se kheenchi line sirf dikhawa hai; screen reader usse nahi jaan sakta ki daam purana hai.

| Kahan | `<del>` | `<ins>` |
|---|---|---|
| Cotton saree | `₹1,200` | `₹950` |
| Chanderi saree | `₹2,800` | `₹2,350` |
| Banarasi saree | `₹6,500` | `₹5,400` |
| Sale ends on | `Sunday` | `Tuesday` |

- `<mark>`: sirf `Show this page at the counter`
- `<small>`: poori aakhri line, dono sentences saath
- Dupatta ka daam nahi badla, to `₹700` par koi tag nahi.

`₹` tag ke andar hi. Saare shabd wahi.

```html
<p>Tea: <del>₹10</del> <ins>₹12</ins>. <mark>Pay before you sit.</mark></p>
<p><small>No tea after 7 pm.</small></p>
```
