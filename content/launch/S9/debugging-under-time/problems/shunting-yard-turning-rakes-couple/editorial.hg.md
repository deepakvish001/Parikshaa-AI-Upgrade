## Samasya

**Yard ke commands chalao aur batao har bhejne par kaunsa wagon jaata hai.**

```text
Input     Output
4 3 5     3
1 2 1 2   1
1 1 2     0
2 2
3 2
3 2
3 1
```

Track 1 par wagons 1 aur 3, track 2 par 2 aur 4 hain. Jodne ke baad track 2 par 2, 4, 1, 3 hain. Ghumane par 3, 1, 4, 2, to wagons 3 aur 1 jaate hain. Track 1 khali hai, 0 deta hai.

## Samasya samjho

- Jodne par track `a` track `b` ke peeche lagta hai, aage nahi.
- Ghumana poori line par lagta hai, pehle jode gaye wagons par bhi.
- Koi bhi track khali ho sakta hai.

> **Note:** Har track par ek turn flag kaafi nahi: jodne ke baad line ke alag hisse alag tarah ghume hote hain.

## Hal tak pahuncho

### Example 1: pehle ghumao, phir jodo

Track 1 par 1, 2 aur track 2 par 3 hai. Track 1 ghumao: 2, 1. Track 1 ko track 2 ke peeche jodo: line 3, 2, 1 hai. Track 2 ghumao: 1, 2, 3. Bhejne par 1 jaata hai.

**Kyun ye example?** Line me ab ek hissa jodne se pehle ghuma hua hai aur ek nahi.

### Brute force

Har track ki list rakho aur har command par copy karo. Ek track par 10^5 wagons hon to 5·10^4 turns matlab billions of steps.

### Optimal

Har wagon ko do padosi slots do, bina ye bataye ki aage kaun hai. Har track apna aage aur peeche wala wagon rakhta hai. Turn in dono ko swap karta hai. Jodna `b` ke peeche aur `a` ke aage wale ko har ek ke khali slot me link karta hai. Bhejne par aage wala wagon jaata hai, uska akela padosi naya front banta hai, aur wapas ishara karne wala slot saaf hota hai.

## Code likho

Input padho, `runYard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shunting-yard-turning-rakes-co-run]]

Time complexity O(n + k + q) hai aur extra space O(n + k) hai.

Aam galti: khali hue track ka peeche wala wagon set chhod dena, jisse baad me gaye hue wagons jud jaate hain.

**Jab direction baar baar badle, to direction store hi mat karo.**
