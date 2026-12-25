## Samasya

**Sabhi bulbs safed karne ke liye kam se kam kul presses batao.**

```text
Input     Output
4 3       7
1 0 2 1
```

Bulb 1 theek karne ke liye button 1 ko 2 baar dabate hain. Baaki ginti ek ek karke nikalti hai, aur unka jod jawab hai.

## Samasya samjho

- `colour[i]` wo colour hai jo bulb `i` abhi dikha raha hai.
- Button `k` dabane se bulbs `k`, `2k`, `3k` aage bhi, sab me 1 judta hai, `c` ke modulo me.
- Agar sab bulb safed hain, to jawab 0 hai.

> **Note:** Presses ka kram matter nahi karta, sirf ye ki har button kitni baar dabaya. `c` baar dabaya button kuch nahi karta, isliye har ginti 0 se `c-1` ke beech hai.

## Hal tak pahuncho

### Example 1: chaar bulb aur do colour

4 bulbs lo, 2 colours, dikh raha hai 0 1 0 0. Button 1 ko kuch nahi chahiye. Button 2 ko ek press chahiye, jisse bulb 4 bhi 1 ho jaata hai. Button 3 ko kuch nahi. Button 4 ko ek press. Kul 2.

**Kyun ye example?** Isse dikhta hai ki ek bulb theek karne wala button aage ka bulb bigaad sakta hai, aur aage wala button use sudhaar deta hai.

### Brute force

Har button ke liye 0 se `c-1` tak har ginti aazmao. Ye `c` ki power `n` tareeke hain, kuch bulbs ke baad namumkin.

### Optimal

Button `k` bulb `i` ko tabhi chhoota hai jab `k`, `i` ko divide kare, yaani `k` hamesha `i` se bada nahi. Bulb 1 sirf button 1 par tika hai. Buttons `1` se `i-1` tay hone ke baad bacho me sirf button `i` hi bulb `i` badal sakta hai. To uski ginti majboor hai: `(c - current) % c`. Ise `i` ke har multiple me jodo. Saare multiple loops milkar lagbhag `n ln n` steps lete hain. Har ginti majboor hai, isliye yahi ekmaatra aur sabse chhota jawab hai.

## Code likho

Input padho, `minPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-gate-colour-bulb-switches-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: jod ko 32-bit me rakhna. `c` jab `10^9` ke paas ho to total aur bulb par juda hua, dono overflow karte hain.

**Jab ek choice sirf khud ko aur bade numbers ko chhoo sakti hai, to chhote se bade ki taraf tay karo.**
