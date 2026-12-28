## Idea

Stream jahan chahe wahan kaat deta hai. Wo bytes ginta hai aur letters ko nahi jaanta, isliye teen bytes ka ek Hindi letter aadha ek piece me aur aadha agle me aa sakta hai. Dono aadhe letter nahi hain. Isliye **pieces ko bytes hi rakho, unhe jodo, aur text ek hi baar, end me banao.**

## Ek-ek kadam

**1. Stream padho.** `for await (const piece of wire)` ek ke baad ek Buffer deta hai aur stream ke saath khatam hota hai. Stream toot jaaye to loop throw karta hai, isliye kuch bhi aise nahi chalta jaise sab theek ho. Har piece ek list me jaata hai.

**2. Jodo.** `Buffer.concat(pieces)` poori report ka ek Buffer banata hai. Koi piece na ho to wo bas khaali hota hai.

**3. Hash.** `node:crypto` ka `createHash("sha256").update(bytes).digest("hex")` kitne bhi bytes se 64 hex chinh banata hai; `slice(0, 8)` wo chhota sum rakhta hai jo taar se jaata hai. Ek byte badlo aur sum bilkul alag aata hai. Kaam par poore 64 ki tulna karo. Loop ke andar har piece par `update` bhi call kar sakte ho: result wahi hai, aur is tarah kitni bhi badi file ka hash use poora rakhe bina ban jaata hai.

**4. Tulna karo, phir padho.** Hex bade letters me bhi wahi matlab rakhta hai, isliye dono sums ko chhote letters me lao. Sirf poori report text aur lines banti hai.

## Aam galtiyan

- **`text += piece`.** Ye har piece par akele `toString()` call karta hai, aur har kata letter `�` ban jaata hai. English report me ye chhupa rehta hai.
- **Har piece ke liye naya hash.** Wo aakhri saat bytes ka sum hai, report ka nahi.
- **Sirf `split("\n")`.** Aakhri `\n` tab ek line zyada de deta hai. Saari khaali lines phenk dena ilaaj nahi: kuch report ki apni hain.

Report ke saath bheja sum durghatna pakadta hai, dhokha nahi: jo report badal sakta hai wo sum bhi badal sakta hai.

## Poora solution

[[code-tabs]]
