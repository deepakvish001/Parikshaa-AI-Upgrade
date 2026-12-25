## Samasya

**Batao saare bags le jaane me coolie kitne metre chalta hai, coach par rukte hue.**

```text
Input    Output
7 3 50   250
```

7 bags hain aur wo ek baar me 3 leta hai, to 3 loaded chakkar chahiye. Coach tak wo 3 baar jaata hai aur wapas sirf 2 baar aata hai. Ye 50 metre ke 5 walk hain, yaani 250.

## Samasya samjho

- `n` bags ki ginti hai, `k` ek baar me sabse zyada kitne, `d` doori metre me.
- Wo gate se shuru karta hai, jahan bags rakhe hain.
- Aakhri bag ke baad ki wapsi nahi ginni.

> **Note:** Kisi chakkar me `k` se kam bags lene se kabhi fayda nahi, chakkar sirf badh sakte hain.

## Hal tak pahuncho

### Example 1: poora fit hone wala case

6 bags lo, ek baar me 3, doori 20 metre. Do loaded chakkar kaafi hain. Wo coach tak jaata hai, wapas aata hai, aur ek baar phir jaata hai. Ye 3 walk hain, yaani 60 metre.

**Kyun ye example?** Yahan `k` se `n` poora divide hota hai, aur isi case me chakkar ke liye `n // k + 1` likhna galat ho jaata hai.

### Brute force

Loop me ek ke baad ek load le jao. 1000000000 bags aur 1 bag per chakkar ho to loop ek arab baar chalta hai, jo bahut slow hai.

### Optimal

Loaded chakkar `t = (n + k - 1) // k` hain, yaani `n / k` upar round kiya hua. Har loaded chakkar coach tak `d` metre ka ek walk hai. Do loaded chakkaron ke beech ek wapsi hoti hai, to wapsi `t - 1` hain. Total `(2t - 1) * d` hai. Ye lagbhag 2 ke baad 18 zero tak ja sakta hai, isliye 64-bit type chahiye.

## Code likho

Input padho, `walkedMetres` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coolie-total-walk-to-coach-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: aakhri chakkar ke baad ki wapsi bhi gin lena, ya jawab 32-bit integer me rakhna.

**Pehle walk gino, uske baad hi doori se guna karo.**
