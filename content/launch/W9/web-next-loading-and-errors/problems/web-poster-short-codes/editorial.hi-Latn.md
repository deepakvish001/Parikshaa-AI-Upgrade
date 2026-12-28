## Redirect throw hota hai

Code padhne me theek lagta hai: code dhoondho, visitor ko aage bhejo, aur kuch fail ho to bata do. Par `redirect()` ko page beech me rokna hota hai, aur JavaScript me kisi function ke andar se ye ek hi cheez kar sakti hai: throw. Isliye `redirect` ek khaas error throw karta hai, aur upar Next.js use pakadkar 307 jawab deta hai. `notFound()` 404 ke liye yahi karta hai.

Beech ka `catch` farak nahi jaanta. Khaas error pehle use milta hai aur wo use band kitaab samajh leta hai. Log me kuch nahi aata, kyunki program ki nazar me sab theek hua.

## Try chhota rakho

`try` me wahi ek line honi chahiye jo aise fail ho sakti hai jiski hame ummeed hai:

```tsx
try {
  return { ok: true, slug: await trekOfCode(code.toUpperCase()) };
} catch (error) {
  console.error(error);
  return { ok: false };
}
```

Isse ek **value** nikalti hai jiske teen chehre hain: mila, kitaab me nahi, kitaab hi nahi. Uske baad kuch catch nahi hota, isliye `notFound()` aur `redirect()` aaram se throw kar sakte hain.

## Ummeed thi ya nahi

Band kitaab pareshaani hai, par jaani-pehchaani. Wo is page ki aam zindagi ka hissa hai, isliye use kisi bhi aur jawab ki tarah draw karte hain, visitor ke liye ek raaste ke saath. Program ki galti alag cheez hai. Use yahan mat pakdo: use `error.tsx` tak udne do, jahan wo dikhti hai.

Aur band kitaab 404 nahi hai. "Hame pata nahi" aur "hai hi nahi" alag hain, aur browser, search engine ya app 404 ko yaad rakhta hai.

## Agar try bada hi rakhna pade

Kabhi call doosron ke code ke bahut andar hoti hai. Tab `catch` apni pehli line me `next/navigation` ke `unstable_rethrow(error)` se khaas errors ko aage bhej sakta hai. Naam ke mutabik ye abhi badal sakta hai. Chhota `try` kabhi nahi badlega.

## Aam galtiyan

- **Sirf redirect ko hatana.** `try` me rakha `notFound()` bhi usi tarah nigal liya jaata hai.
- **`try` ke andar `return redirect(…)`.** `return` se kuch nahi badalta: throw pehle aata hai.

[[code-tabs]]
