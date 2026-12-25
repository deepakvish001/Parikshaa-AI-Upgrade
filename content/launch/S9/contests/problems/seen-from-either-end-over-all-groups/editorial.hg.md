## Samasya

**Kram rakhne wale saare groups par left ya right se dikhne wale players ki ginti jodo.**

```text
Input     Output
4         29
3 1 4 2
```

`3 1 4 2` me sirf height 1 wala dono taraf se chhup sakta hai: left camera ke liye 3 ko jaana hoga, ya right ke liye 4 aur 2 ko.

## Samasya samjho

- `h[i]` position `i` wale player ki height hai.
- Group positions ka koi bhi set hai; players apna kram rakhte hain.
- Barabar height wala bhi view rokta hai.

> **Note:** `2^n` groups hain, isliye sum ko ulat do: har player ke liye gino ki wo kitne groups me dikhta hai.

## Hal tak pahuncho

### Example 1: teen players, ek tie ke saath

Heights `2 2 1` lo. Pehle player ke left me koi rokne wala nahi, to uske saare 4 groups count hote hain. Doosre ko left se pehla rokta hai aur right me koi nahi, to phir 4. Teesra aakhri hai, to 4. Sum 12 hai.

**Kyun ye example?** Barabar wali jodi dikhati hai ki tie ek camera ko rokta hai jabki doosra phir bhi dekh sakta hai.

### Brute force

Saare groups banao aur har ek ke har player ko check karo. Ye lagbhag `2^n` guna `n^2` steps hain, 30 players par hi namumkin.

### Optimal

`gl` aur `gr` left aur right me usse na-chhote players ki ginti maano. Left camera use tab dekhta hai jab saare `gl` chale jaayein: `2^(n-1-gl)` groups. Right wala `2^(n-1-gr)` groups me. Dono `2^(n-1-gl-gr)` groups me. Pehle do jodo aur teesra ghatao. Heights par Fenwick tree ek pass me `gl` deta hai aur right se ek pass me `gr`.

## Code likho

Input padho, `seenTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seen-from-either-end-over-all-run]]

Time complexity O(n log V), V is the largest height hai aur extra space O(n + V) hai.

Aam galti: dono camera dekhein to player ko do baar ginna, ya barabar height ke upar se dikhne dena.

**Saare groups par sum aksar har element par ye ginna hota hai ki kitne groups use pasand karte hain.**
