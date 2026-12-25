## Samasya

**Har counter ke bills ki ginti, jod aur sabse bada bill print karo, phir poori file ki ek line.**

```text
Input           Output
4               tea bills=3 net=25 top=coffee:20
tea chai 10     snack bills=1 net=25 top=puff:25
snack puff 25   ALL bills=4 net=50
tea coffee 20
tea lassi -5
```

Tea `10 + 20 - 5` jodta hai aur uska sabse bada bill coffee hai. Snack mein sirf puff hai.

## Samasya samjho

- Har array ki key counter ka naam hai.
- Refund jod ko ghatata hai aur phir bhi top bill ho sakta hai.
- Barabar amount top ko nahi badalta.

> **Note:** `for (c in count)` ka koi pakka order nahi, aur is awk mein `asort` hota hi nahi.

## Hal tak pahuncho

### Example 1: Sirf refunds wala din

Ek counter ke bills -8, -3 aur -3 hain. Pehla bill top ko -8 karta hai. Doosra bada hai, to top -3 ho jaata hai. Teesra barabar hai, kuch nahi badalta. Jod -14 hai.

**Kyun ye example?** Sab amounts negative hon to 0 se shuru hua maximum kabhi nahi hilta.

### Brute force

Har counter ke liye file dobara padhna thode counters par chalta hai, par kaam counters guna lines badhta hai.

### Optimal

Har line ek baar padho. Counter pehli baar dikhe to use `name[++n]` mein jodo aur pehle bill ko top maano. Phir ginti, jod aur strict compare karo. Ant mein `name` par 1 se `n` tak chalo aur `printf` lagao, jo kabhi set na hue jod ko bhi 0 print karta hai.

## Code likho

Input padho, `report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(c) hai.

Aam galti: Shuru mein top khaali chhodkar `>` se compare karne par wo counters kho jaate hain jinke saare bills zero ya kam hain.

**Maximum ko pehli asli value se shuru karo, aur order khud yaad rakho.**
