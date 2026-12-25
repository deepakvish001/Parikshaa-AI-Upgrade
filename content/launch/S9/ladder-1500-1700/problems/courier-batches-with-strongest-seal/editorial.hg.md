## Samasya

**Line ko theek k batches me aise kaato ki batch XORs ka AND sabse bada ho.**

```text
Input         Output
5 3           10
1 11 11 6 8
```

Batches (1, 11), (11) aur (6, 8) ke check codes 10, 11 aur 14 hain, to seal 10 hai.

## Samasya samjho

- Batch padosi tubes ka hissa hai.
- Batches theek `k` chahiye, zyada se zyada nahi.
- Seal AND hai, to bit tabhi rehta hai jab har batch me ho.

> **Note:** Har bit ke liye alag cuts nahi chun sakte: ek cut ko jawab ke saare bits ek saath sambhaalne padte hain.

## Hal tak pahuncho

### Example 1: ek kaam ke bit wale codes

4, 0, 4, 4 lo, k 3 hai, aur T = 4 poochho. Prefixes 0, 4, 4, 0, 4 hain. Poori line 4 deti hai, jo odd k se match karta hai. Cuts par prefix pehle 4 phir 0 chahiye. Position 1 par 4 hai aur position 3 par 0. Do cuts se batches banti hain 4, phir 0 aur 4, phir 4. Har ek me bit 4 hai, to T = 4 chalta hai.

**Kyun ye example?** Isse dikhta hai ki zaroori prefix values baari baari badalti hain.

### Brute force

k − 1 cuts ka har set try karo. 80000 tubes me ye bahut zyada hain.

### Optimal

Jawab sabse upar ke bit se tay karo. Trial mask T ke liye har batch XOR me T hona chahiye. Batch XOR uske do ends ke prefix values ka XOR hai. To sirf T ke bits dekho: pehle cut par prefix T, doosre par 0, phir T, aise hi. Poora prefix k odd ho to T aur even ho to 0 hona chahiye. Agar hai, to zaroori value wali pehli position lo, phir agli, jab tak k − 1 cuts na ho jayein. Sabse pehli lene se sabse zyada jagah bachti hai. Aakhri batch me parity se T apne aap hota hai.

## Code likho

Input padho, `bestSeal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-batches-with-strongest-run]]

Time complexity O(30 · n) hai aur extra space O(n) hai.

Aam galti: batch XOR par greedy cut karke extra batches jodna. Do batches jodne se T ke bits palat jaate hain.

**Parts ke AND ke liye ek mask poochho aur parts ko prefix values me badlo.**
