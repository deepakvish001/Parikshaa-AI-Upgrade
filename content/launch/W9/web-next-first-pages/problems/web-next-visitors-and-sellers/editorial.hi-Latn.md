## Idea

Pichhle problem me layout ek folder ka tha, aur wo folder address ka hissa tha. Yahan `/booking` aur `/rules` ke address me kuch bhi ek jaisa nahi, phir bhi dono ko ek hi layout chahiye.

Iske liye brackets me naam wale folders hote hain. Aise folder ko **route group** kehte hain. Wo pages ko ikattha karta hai, par address me kuch nahi jodta:

| File | Address |
|---|---|
| `app/(visitors)/stalls/page.tsx` | `/stalls` |
| `app/(sellers)/rules/page.tsx` | `/rules` |
| `app/(sellers)/rules/rule-card.tsx` | koi nahi, address sirf `page.tsx` se banta hai |

Teesri line bhi kaam ki hai: jo cheez ek hi page ko chahiye, wo uske bilkul paas rakhi ja sakti hai.

## Kadam dar kadam

**1. Menu.** `app/(sellers)/layout.tsx` sellers ke dono pages ke chaaron taraf rehta hai. Links me address likhte hain, folder nahi, isliye brackets nahi:

```tsx
<Link href="/rules">Rules</Link>
```

Root layout dono groups ke chaaron taraf hai. Isliye ek taraf se doosri taraf jaane par site naye sire se load nahi hoti.

**2. Card.** Jis file ka naam `.module.css` par khatam hota hai wo **CSS module** hai. Tum `.card` likhte ho, aur Next.js usse aisa naam banata hai jo kisi aur file ka nahi. Ye naam import se milta hai:

```tsx
import styles from "./rule-card.module.css";

<article className={styles.card}>
```

Stall card ki bhi ek class `card` hai, aur `globals.css` ki bhi. Koi kisi ko nahi chhedta.

Kaam par sites me aksar `(shop)` aur `(account)` jaise groups hote hain. Global CSS sirf us cheez ke liye rakhte hain jo sach me har jagah chalti hai: rang, fonts, body.

## Aam galtiyan

- **`href="/(sellers)/rules"`.** Brackets sirf tumhare project me hain. Is address par kisi ko page nahi milta.
- **Dono ke liye ek menu.** Sabko saare links dikhana hi to fair hataana chahta tha.
- **`.card` wali aam `rule-card.css`.** `/rules` par sab theek dikhta hai. Par visitor link se aage badhe to styles load hi rehti hain, aur home page ka safed card hara ho jaata hai. Reload karne par phir safed. Aisi galti dhoondhna mushkil hota hai.
- **Module ke saath `className="card"`.** Page par class ka naam kuch aur hai, isliye tumhare rules nahi lagte. `styles.card` likho.

[[code-tabs]]
