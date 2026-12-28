Nehru Park pool ka register do batches ke liye haath se likha gaya tha. Ab `batches.ts` me chaar hain, alag limits aur ages ke saath. **`register.tsx` aur `batch-card.tsx` ko phir se banao taaki `batches` ke har batch ko apna card mile, usi order me.** Baaki files fixed hain. Aaj ke do cards markup dikhate hain: uske labels, classes aur button ke naam rakho, aur ids bhi, aage batch ki `id` ke saath, jaise `little-in`.

**Ek card me**

- Enter ya Add ek swimmer jodta hai. Phir dono fields khaali hote hain aur focus Name me hota hai.
- Khaali naam par `Write a name` aata hai, batch se bahar ki age par `Age must be 6 to 11`. Naam pehle dekha jaata hai, focus galat field me jaata hai, aur agle sahi Add ke saath error chala jaata hai. Baaki cards nahi badalte.
- Pehle wale, `limit` tak, `little-in` me rehte hain, baaki `little-wait` me, jis order me aaye. Line kehti hai `2 of 2 swimming, 1 waiting`.
- Take out ke baad pehla wait karne wala upar aata hai, aur focus card ki heading par jaata hai.

**Poora pool**

- `#whole` saare batches jodta hai: `Whole pool: 5 swimming, 1 waiting`.
- Ek batch me likhna, jodna ya nikaalna doosre batch ke kisi swimmer ko phir se draw nahi karta. Register ke neeche ka meter ginta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Little fish me Asha 7, Bittu 9 aur Chini 6 jodo: Chini wait karti hai, aur pool me `2 swimming, 1 waiting` hai. Asha ko nikaalo: Chini swim karti hai.
