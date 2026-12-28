## Khud ko likhi chitthi

Page server par draw hota hai, aur API bhi usi server par chalti hai. Jab page `fetch("http://localhost:3000/api/leaders")` bulata hai, to program khud ko chitthi likhta hai, post karta hai, aur daakiye ka intezaar karta hai. Isme teen gadbad hain:

- **Address.** Doosri machine par site ka port ya naam alag hota hai. `/api/leaders` jaisa chhota address bhi kaam nahi aata: server par koi page khula nahi hai jahan se wo shuru ho, isliye `fetch` use mana kar deta hai.
- **Build.** Jab site build ho rahi hoti hai tab kuch chal nahi raha hota, isliye us waqt draw hone wala page pooch hi nahi sakta.
- **Kharcha.** Har visit do ban jaati hai, aur list bekaar me JSON banti hai aur wapas khulti hai.

## Ek function, do darwaaze

Dono ko asal me wahi kaam chahiye. Wo `lib/leaders.ts` me jaata hai:

```ts
export async function getLeaders(): Promise<Leader[]> {
  const rows = await readRoster();
  return rows
    .filter((row) => !row.away)
    .sort((a, b) => b.treks - a.treks)
    .map(({ name, village, treks }) => ({ name, village, treks }));
}
```

Route `Response.json(await getLeaders())` se jawab deta hai. Page usi function ka await karta hai aur list draw karta hai. API bani rehti hai, kyunki app ek alag program hai aur uske paas andar aane ka doosra raasta nahi.

Bahut si teams aise saare functions ek folder me rakhti hain, aur kisi page ko data kisi aur tareeke se padhne nahi deti. Tab "phone numbers bahar nahi jaate" jaise niyam ki ek hi jagah hoti hai, aur jaanchne ki bhi ek hi.

## Aakhri kadam zaroori hai

`{ name, village, treks }` teen fields wala naya object banata hai. Iske bina bhi function apne type me fit hota hai, kyunki zyada fields wala object TypeScript ke liye theek hai, aur API saare phone numbers de deti.

## Aam galtiyan

- **Browser se poochhna.** `useEffect` se address ki dikkat chali jaati hai, par page khaali aata hai aur visitor do baar wait karta hai.
- **Page me roster padhna.** Chalta hai, par ab niyam do jagah likhe hain, aur ek din unme se ek hi badla jaayega.
- **Page ko build ke waqt draw hone dena.** Is page me kuch bhi Next.js ko nahi batata ki roster badalta hai, isliye `dynamic = "force-dynamic"` wali line rehni chahiye.

[[code-tabs]]
