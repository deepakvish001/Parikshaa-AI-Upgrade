## Samasya

**Batao har porter dock par kab pahunchta hai, jab har darwaza ek time window ke liye band hai.**

```text
Input     Output
10 2 3    10 15 19
3 5 8
7 14 16
0 3 8
```

t - x me darwaza 1, 2 se 5 tak ko 5 par bhejta hai, aur darwaza 2, 7 se 9 tak ko 9 par. Start 3, 5 ban kar 15 par pahunchta hai. Start 8, 9 ban kar 19 par.

## Samasya samjho

- Darwaza minute a par band hai aur minute b par khula.
- Jo porter rukta hai wo aage ke har darwaze par der se aata hai.
- Jawab porters ke kram me print hote hain.

> **Note:** Porters ek doosre par asar nahi karte, par unhe ek ek karke chalana n gunaa q hai.

## Hal tak pahuncho

### Example 1: ek intezaar jo agla intezaar laata hai

L = 6 lo, position 1 ka darwaza 1 se 4 band, position 3 ka 6 se 8 band, aur start 0. Porter darwaza 1 par 1 pe aata hai, 4 pe nikalta hai, darwaza 2 par 6 pe aata hai, 8 tak rukta hai aur 11 pe pahunchta hai. t - x me: 0 kood kar 3, phir 3, 3 se 5 ki range me hai to 5, aur 5 + 6 = 11.

**Kyun ye example?** Pehla intezaar hi doosre darwaze ko important banata hai.

### Brute force

Har porter ko har darwaze se chalao. Limits par 90 karod steps.

### Optimal

Chalte waqt t - x badalta nahi. Position p ke darwaze par wo tabhi badalta hai jab a - p se b - p tak me ho, aur b - p ban jaata hai. To jawab aisi chhalangon ki chain hai, aur aakhri value plus L pahunchne ka minute. Darwaze aakhri se pehle tak lo. Darwaza i ki range ka anjaam wahi hai jo baad ke darwazon ke baad b - p ka hota hai: use padho, phir poori range par assign karo. Sirf starts aur b - p values padhi jaati hain, to unhe segment tree me compress karo. Har assignment par uska step likho aur point padhte waqt raaste ka sabse naya stamp lo.

## Code likho

Input padho, `arrivals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shut-doors-along-the-corridor-run]]

Time complexity O((n + q) log(n + q)) hai aur extra space O(n + q) hai.

Aam galti: darwaze ko us time se check karna jisme pehle ke intezaar nahi jude.

**Wo cheez dhoondo jo chalne par badalti nahi, phir darwaze ranges ban jaate hain.**
