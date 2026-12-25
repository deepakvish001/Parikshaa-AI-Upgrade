## Samasya

**Har jump ke nishaan ke wo cells gino jinhe koi baad wala jump nahi dhakta.**

```text
Input     Output
4 4       0 4 3 4
3 1 5 8
```

Pehla nishaan, cells 3 se 6, left se doosre jump aur right se teesre jump se kha liya jaata hai, to kuch nahi bachta.

## Samasya samjho

- Nishaan ko sirf baad wale jumps chhupa sakte hain.
- Saare nishaanon ki length `w` hi hai.
- Positions ek billion tak hain, to cells ek ek karke paint nahi kar sakte.

> **Note:** Barabar length ki wajah se hi do padosi kaafi hain.

## Hal tak pahuncho

### Example 1: ek hi taraf do baad wale nishaan

`w` ko 5 lo aur pehla jump 10 se shuru ho. Baad ke jumps 6 aur 8 se shuru hote hain. 6 wala nishaan 10 tak dhakta hai, aur 8 wala 12 tak. Paas wala wo sab dhak leta hai jo door wala dhakta hai, to 2 cells bachte hain: 13 aur 14.

**Kyun ye example?** Isse dikhta hai ki ek taraf ka door wala nishaan kuch nahi jodta.

### Brute force

Har jump se har baad wala nishaan kaato. 100000 jumps par ye karib 5 billion jode hain.

### Optimal

`x` se pehle shuru hone wale baad ke nishaanon me sabse paas wala sabse aage right tak jaata hai. `x` par ya uske baad shuru hone walon me sabse paas wala dhaka hua hissa shuru karta hai. To dikhne wala hissa `max(x, p + w)` se `min(x + w, s)` tak hai, jahan `p` aur `s` ye do starts hain. Saare jumps ko start, phir time se sort karke linked list banao. Time order me chalo. List me sirf current aur baad wale jumps bache hote hain, to uske padosi theek `p` aur `s` hain. Phir use hata do.

## Code likho

Input padho, `visibleCells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:long-jump-pit-marks-still-seen-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: padosi aapas me overlap karein to negative length de dena.

**Baad wale items me padosi chahiye to sorted linked list se items time order me delete karo.**
