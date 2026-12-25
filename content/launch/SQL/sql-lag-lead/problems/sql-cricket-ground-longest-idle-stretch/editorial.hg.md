## Samasya

**Har ground ke liye season ke bina match wale dinon ka sabse lamba run nikalo, uske pehle aur aakhri din ke saath.**

## Samasya samjho

Stretch season ke sire chhoo sakta hai, bahar ke fixtures nahi gine jaate, aur unused ground poore season khaali hai.

> **Note:** Kisi bhi "sabse lamba gap" wale sawaal mein pehle event se pehle aur aakhri ke baad wale time ke baare mein poochho.

## Hal tak pahuncho

1. Matches 3, 8, 21 aur 28 November ko. **Kyun ye example?** Sabse lamba gap andar hai: 9 se 20.
2. Matches sirf 20 November se. **Kyun ye example?** Jawab, 1 se 19, ke baayein koi match nahi.

**Season se ek din pehle aur ek din baad ek nakli match jod do.** Ab har quiet stretch do padosi marks ke beech hai, aur `LEAD` daayein wala laata hai. Length din ka difference minus 1 hai. Stretch baayein mark ke agle din se daayein mark ke pichhle din tak hai.

Ek din ke do matches se length -1 aati hai; woh tabhi jeetti hai jab kuch bhi free na ho, isliye use 0 karke NULL dates dikhate hain.

## Code likho

Marks `UNION ALL` se banao, `grounds` se shuru karke, taaki khaali grounds bache rahein. Gaps ko length, phir date se rank karo. Doosra tab free dinon ko group karta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Old Fort ke marks 31 October, 6, 22 aur 1 December hain, yaani 5, 15 aur 8 free din; 15 jeetta hai, 7 se 21 November.

**Time complexity:** `M` matches aur `G` grounds ho to marks sort karna `O((M + 2G) log(M + 2G))` hai. Calendar wala tareeka `D` season dinon ke liye `O(G·D)` rows banata hai.

**Aam galtiyan:** edges bhoolna; marks season ke dinon par hi rakhna; bahar ke fixtures ginna; khaali grounds kho dena.
