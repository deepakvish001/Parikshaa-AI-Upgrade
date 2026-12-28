## Idea

Props ka type do logon ke beech ka vaada hai: ek jo card likhta hai aur ek jo use karta hai. Wo batata hai ki kya dena zaroori hai, kya chhoda ja sakta hai, aur kaunsi values ka matlab hai. Vaada pakka ho to galat card likhte waqt hi pakda jaata hai, notice board par nahi.

## Kadam dar kadam

**1. Kind ke liye pakke texts.** `string` to `"party"` ko bhi aane dega, aur phir card par aisi class hogi jise koi style nahi jaanta.

```tsx
kind: "meeting" | "camp" | "water";
```

**2. Jo chhoda ja sakta hai, uske liye question mark.** `seats?: number` ka matlab hai number ya `undefined`. `"12"` jaisa text phir bhi mana hai.

**3. Andar ki cheez ke liye `ReactNode`.** Ye React ka apna type hai, page par dikhne wali har cheez ke liye: text, numbers, elements, lists aur kuch nahi. `string` gram sabha ke do paragraphs ko mana kar deta. `any` function ko bhi le leta, jo kuch nahi dikhata.

**4. Seats ke baare me sahi sawaal poochho.**

```tsx
{seats !== undefined && <p className="seats">Seats left: {seats}</p>}
```

Hume jaanna hai ki number diya gaya tha ya nahi. `seats &&` kuch aur poochhta hai: ki wo 0 to nahi. 0 ke liye jawab khud 0 hai, aur React wo 0 page par likh deta hai.

**5. `children` ko jagah do, test nahi.** `undefined` ke liye React kuch nahi dikhata, isliye khaali card ko koi `if` nahi chahiye. Number 0 baaki numbers ki tarah hi dikhta hai.

## Aam galtiyan

- **`seats && ...`.** Bhari hui sewing class `Seats left: 0` ki jagah akela `0` dikhati hai.
- **`children ? ... : null`.** Gaon me bina nal ke 0 ghar hain. Ye achhi khabar hai, aur wo gaayab ho jaati hai.
- **Pehli value `seats = 0`.** Ab "nahi diya" aur "koi nahi bachi" ek jaise dikhte hain, aur meeting kehti hai ki wo bhar gayi.
- **`kind: any`.** Page chalta hai, par `kind="party"` bhi chal jaata hai. Tab `uses.tsx` me jis error ka intezaar tha wo nahi aata, aur TypeScript ye bata deta hai.

## Poora solution

[[code-tabs]]
