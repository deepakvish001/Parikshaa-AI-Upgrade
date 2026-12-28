Ek cousin shaadi ke gaane ke bol bhejti hai. Chorus baar baar aata hai, isliye wo use ek hi baar likhti hai. Baad mein wo sirf ek **copy mark** `(back,length)` lagati hai.

Packed gaana baayein se daayein padha jaata hai, aur text apne ant mein badhta hai:

- Chhota letter ya `_` (ye space ki jagah hai) waisa ka waisa text mein judta hai.
- Mark `(back,length)` `length` characters jodta hai, **ek ke baad ek**. Har baar text ko us waqt jaisa hai waisa dekho, uske ant se `back` characters gino (`1` aakhri wala hai), aur wahi character phir se jodo.

`length` `back` se bada ho sakta hai. Agar mark shuru hote waqt `back` text ke characters ki ginti se bada ho, to gaana **broken** hai, aur uska kuch bhi nahi gina jaata.

Wo ye bhi jaanna chahti hai ki kitna bacha. Packed gaane mein letter ya `_` ka kharch 1 hai, aur mark ka 3, uske numbers kuch bhi hon. **Saved** hai poore text ke characters ki ginti minus packed gaane ka kharch. Ye 0 se neeche bhi ja sakta hai.

**`unpack(pieces)` likho.** `pieces` gaane ke kram mein ek array hai. Har piece letters aur `_` ka text hai, ya do numbers ka array `[back, length]`. `[text, saved]` return karo, ya gaana broken ho to `null`.

Web pages aksar aise hi bheje jaate hain: `gzip` bhi aisi copies use karta hai. Wo zyada aane wale letters ko kam bits mein bhi likhta hai, jo humne chhod diya hai. Function ke aas paas ka program gaane padhta hai aur print karta hai.
