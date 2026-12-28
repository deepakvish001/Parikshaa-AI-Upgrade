Kamala ne Friday ko apni price list badli. Har naya daam usne purane ke baad type kar diya. Ab grahak ko `₹1,200 ₹950` dikhta hai, aur samajh nahi aata ki dena kaunsa hai.

Chaar tag padhne wale ko batate hain:

- `<del>`: ye **ab sach nahi** hai.
- `<ins>`: ye **uski jagah** aaya hai.
- `<mark>`: **abhi ye dekho**, jaise highlighter pen se.
- `<small>`: **side note**, jaise sale ki sharten.

Sirf CSS se line kyun na kheench dein? Wo line bas dikhawa hai. Screen reader (wo program jo page ko bol kar padhta hai) us se nahi jaan sakta ki daam purana hai. Tag page ka hi hissa hota hai.

**`index.html` me in tukdon par tag lagao:**

| Kahan | `<del>` | `<ins>` |
|---|---|---|
| Cotton saree | `₹1,200` | `₹950` |
| Chanderi saree | `₹2,800` | `₹2,350` |
| Banarasi saree | `₹6,500` | `₹5,400` |
| Sale ends on | `Sunday` | `Tuesday` |

- `<mark>`: sirf `Show this page at the counter`
- `<small>`: poori aakhri line, dono sentences ek saath
- Dupatta ka daam nahi badla, isliye `₹700` par koi tag nahi.

`₹` tag ke andar hi rakho. Saare shabd waise hi rehte hain.

Example, ek chai ki dukaan se:

```html
<p>Tea: <del>₹10</del> <ins>₹12</ins>. <mark>Pay before you sit.</mark></p>
<p><small>No tea after 7 pm.</small></p>
```
