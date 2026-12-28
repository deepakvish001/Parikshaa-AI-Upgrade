Asha ne handloom fair ka price page theek se jamaya. Price likhne wala function ab `lib/price.ts` me hai, aur page use `label` naam se list ko deta hai. Tab se logon ko error page milta hai: server `500` jawab deta hai. Uske log me likha hai:

`Functions cannot be passed directly to Client Components`

Page server par chalta hai. List me `"use client"` hai, kyunki uske do choices ko click chahiye. Page jo kuch list ko deta hai, use HTML ke saath browser tak jaana padta hai.

**Page ko phir se chalao.** Tum `app/page.tsx` aur `components/price-tags.tsx` badal sakte ho; `lib` ki files jaisi hain waisi theek hain.

- Page `200` jawab de, aur shuru me ek metre ka price dikhaye: `₹480 a metre`.
- `Per saree` 5.5 metre ki saree ka price dikhaye: `₹2,640 a saree`. Prices poore rupees me hain, aur aadha rupee upar jaata hai. `Per metre` se pehle wala price wapas aaye.
- `getOffers()` jin kapdon ke naam deta hai, un par `On offer` ka mark bana rahe, baaki par nahi.
- Har kapda ek hi `<li>` rahe, apne naam, price aur mark ke saath.

`lib/cloths.ts` sirf server par chalti hai: agar browser ki koi file usse `getCloths` ya `getOffers` le, to site build nahi hoti.

**Example.** `Per saree` par click karne ke baad Karvati tussar, jo `₹2,150 a metre` hai, `₹11,825 a saree` dikhata hai.

Dono files me jo classes hain, wo use ke liye taiyaar hain.
