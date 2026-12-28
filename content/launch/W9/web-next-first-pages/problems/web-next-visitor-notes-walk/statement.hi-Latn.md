Handloom fair ki site par har page ke upar "My notes" naam ka ek box hai. Logon ki shikayat hai: "Menu me Halls par click karte hi mere notes gayab ho jaate hain!"

Aam `<a>` se browser poora page phenk deta hai aur agla page shuru se load karta hai. Box bhi naya ban jaata hai, isliye khaali hota hai. Next.js ke paas iske liye apna link hai: `import Link from "next/link"`, phir `<Link href="/halls">Halls</Link>`. Ye sirf page badalta hai. Layout me jo hai wo screen par bana rehta hai.

**Aisa karo ki site me ghoomne par notes bane rahein.** Links do files me hain:

- `components/fair-links.tsx`, yaani menu: `Home`, `Halls`, `Timings` aur `Price list`
- `app/halls/page.tsx`: link `Silk hall`

Saare links ke naam aur unke addresses wahi rakho. Wo links hi rahein, button nahi, aur har page se chalein.

`Price list` ka address `/price-list.txt` hai. Wo site ka **page nahi, ek file** hai, isliye wo aam `<a>` hi rahega.

**Example.** `/` par notes me `Stall 12: blue ikat` likho aur `Halls` par click karo. Page par heading `Halls` aati hai, aur box me ab bhi `Stall 12: blue ikat` hai. Phir `Silk hall` par click karo: text ab bhi wahin hai.

Koi browser me address type kare ya reload kare to notes chale jaate hain. Wo theek hai.
