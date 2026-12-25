## Samasya

**Do runners ki race me leader kitni baar badla, ye gino.**

```text
Input   Output
3 2     1
2 5
2 1
3 4
3 3
4 4
```

Tukdon ke ant par gap 4, 2, -1, -1 hai. Sign ek baar plus se minus hota hai aur wapas nahi aata.

## Samasya samjho

- Runner ki watch stretches ki list deti hai, moments ki nahi.
- Barabari ka matlab koi leader nahi, isliye gap ke zero chhod do.
- Gap lagbhag 4 * 10^11 tak jaa sakta hai.

> **Note:** Do breakpoints ke beech dono speeds fixed hain, isliye gap seedhi line me chalta hai.

## Hal tak pahuncho

### Example 1: ek badlaav jo barabari se hokar guzarta hai

Maano teen breakpoints par gap 6, 0 aur -2 hai. Pehle Asha lead karti hai, phir koi nahi, phir Bela. Ye ek badlaav hai. 6, 0 aur 3 me koi badlaav nahi, kyunki ab tak sirf Asha ne lead li.

**Kyun ye example?** Dono jaal yahin hain: barabari wale moment ko ginna, aur usse pehle kaun aage tha ye bhool jaana.

### Brute force

Second dar second chalo aur gap dekho. Bharosa aasaan hai, par daud 4 * 10^8 seconds tak chal sakti hai.

### Optimal

Dono lists me ek ek pointer aur current stretch ka bacha time rakho. Dono me se chhota lo, step guna speed ka fark gap me jodo, aur dono se ghatao. Jab gap zero na ho, uska sign aakhri nonzero sign se milaao.

## Code likho

Input padho, `leadChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:how-often-the-race-lead-change-run]]

Time complexity O(n + m) hai aur extra space O(1) hai.

Aam galti: Sirf pichhle tukde se compare karna, jisse barabari se hokar hua badlaav kho jata hai, ya gap ko 32-bit me rakhna.

**Events ke beech speed constant ho to sirf events dekhna kaafi hai.**
