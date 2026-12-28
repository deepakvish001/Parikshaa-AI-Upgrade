## Idea

Client component do baar banta hai: server par HTML ke liye, phir browser me. Dono roop ek jaise hone chahiye. Do tarah ki values is rule ko chupke se todti hain:

- **Chance.** State ki shuruaati value me `drawThread()` ek baar server par chalta hai aur ek baar browser me. Yaani do number bante hain.
- **Machine ki jagah.** Time zone ke bina date us computer ke zone me likhi jaati hai jo use likh raha hai. Servers zyadatar UTC par chalte hain, India se saadhe paanch ghante peeche.

Dono ka ilaaj ek hi hai: **server par ek baar tay karo, ya machine par kuch mat chhodo**.

## Kadam dar kadam

**1. Thread page me nikaalo.** Page sirf server par chalta hai. Jo mila wo client component ko do. Number HTML ke saath jaata hai, isliye browser usi number se shuru karta hai:

```tsx
await connection();
const firstThread = drawThread();
// …
<LuckyTicket firstThread={firstThread} shows={shows} />
```

**2. Har visit par karo.** Ye page aisa kuch nahi maangta jo kisi ek visitor ka ho. Isliye Next.js use build ke waqt ek hi baar banata, aur sabko wahi ek thread milta. `await connection()` ek asli visit ka intezaar karta hai.

**3. Use shuruaati value banao**: `useState(firstThread)`. `Draw again` browser me `drawThread()` bula sakta hai, kyunki click pehle roop ke baad aata hai. Tab kisi cheez ka mel khaana zaroori nahi.

**4. Zone ka naam likho**: `timeZone: "Asia/Kolkata"`. Kaam par ye har us date me hona chahiye jo server likhta hai.

## Aam galtiyan

- **Effect me thread nikaalna.** Error nahi aata, par server ke HTML me jagah khaali hai, aur number baad me kood kar aata hai.
- **`connection()` bhool jaana.** `next dev` me page har visit par banta hai, isliye sab sahi lagta hai. Sabko ek hi thread mil raha hai, ye sirf build ki hui site par dikhta hai.
- **Sirf number theek karna.** Tab `Dawn warping` `Saturday` par dikhta hai, poora ek din galat. Yahan koi error nahi batata, kyunki ye server aur ye browser dono UTC par hain.
- **`suppressHydrationWarning`.** React chup ho jaata hai aur server ka text rehne deta hai, jabki browser ki state me doosra number hai.

[[code-tabs]]
