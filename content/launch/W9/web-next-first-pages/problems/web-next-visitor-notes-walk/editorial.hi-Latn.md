## Idea

`<a>` par click karo to browser page bhool jaata hai: har component, har state, har likha hua text. Phir wo agla page load karta hai aur React bilkul shuru se chalta hai.

`<Link>` usse pehle hi kaam sambhaal leta hai. Wo sirf agla page maangta hai aur use purane page ki jagah rakh deta hai. Layout dono pages ka ek hi hai, isliye React use chhoota nahi. Notes ka box layout me rehta hai, aur uska `useState` text sambhaal kar rakhta hai.

Yaani box kabhi kharab tha hi nahi. Galti links me thi.

## Kadam dar kadam

**1. Menu.** `Link` import karo aur `a` ki jagah likho. `href` nahi badalta.

```tsx
import Link from "next/link";

<Link href="/halls">Halls</Link>
```

Page par ye ab bhi asli `<a href="/halls">` hai. Log ise naye tab me khol sakte hain, aur ye script load hone se pehle bhi chalta hai.

**2. Halls page.** Silk hall ka link bhi isi site ke page par jaata hai, isliye usme bhi yahi badlaav.

**3. Price list.** `/price-list.txt` folder `public` ki ek file hai. Layout me rakhne ke liye koi page hai hi nahi, isliye aam `<a>` sahi hai. Doosri websites ke links ke liye bhi yahi baat hai.

Ek aur fayda hai: `<Link>` screen par aate hi Next.js uske peeche wala page load karna shuru kar deta hai. Phir click turant lagta hai. Ye build ki hui site me hota hai, development ke waqt nahi.

## Aam galtiyan

- **Sirf menu badla.** Page ke andar bacha hua ek `<a>` bhi notes khone ke liye kaafi hai. Poore project me `<a href="/` dhoondho.
- **`router.push` wale buttons.** Notes bane rehte hain, par button naye tab me nahi khulta, aur screen reader use link nahi bolta. Kahin jaana ho to link lagao.
- **Bina slash ka `href="timings"`.** Ye us address se gina jaata hai jis par tum ho. `/halls/silk` se ye `/halls/timings` par le jaata hai, jo hai hi nahi. Shuruaat `/` se karo.
- **`<Link><a>Halls</a></Link>`.** Purane lessons me ye milta hai. Aaj `Link` khud `<a>` banata hai, isliye link ke andar link ban jaata hai aur browser me error aata hai.

[[code-tabs]]
