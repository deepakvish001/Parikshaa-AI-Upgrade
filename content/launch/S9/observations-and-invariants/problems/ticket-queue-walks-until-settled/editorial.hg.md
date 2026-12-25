## Samasya

**Wo walks gino jo tab tak hote hain jab koi queue apne baad wali se lambi na rahe.**

```text
Input     Output
4         3
1 0 1 0
```

Queues `1 0 1 0` aakhir me `0 0 1 1` hoti hain. Do logon ke positions shuru me 4 aur ant me 7 jodte hain, to 3 walks hue.

## Samasya samjho

- `a[i]` poore logon ki ginti hai.
- Ek walk ek window daayein jaata hai.
- Walks ka kram jawab nahi badalta.

> **Note:** Saare logon ke window number jodo. Har walk ye sum theek 1 badhata hai, to jawab aakhri sum minus pehla sum hai.

## Hal tak pahuncho

### Example 1: averages chhote hone par bhi walk hota hai

`1 0 0 1 0` lo. Pehli teen windows `0 0 1` par settle hoti hain aur aakhri do `0 1` par. Baayan hissa 1 par khatam hota hai aur daayan 0 se shuru, to ek aadmi paar jaata hai. Paanchon `0 0 0 1 1` par settle hoti hain.

**Kyun ye example?** Baayein hisse ka average chhota hai, phir bhi dono ko judna padta hai.

### Brute force

Ek baar me ek aadmi bhejo. Walks karib 10^13 tak ho sakte hain, to ye khatam nahi hota.

### Optimal

Settle hisse me sirf do size ki queues hoti hain, q aur q + 1, chhoti pehle. Windows baayein se padho aur har ek ko naye hisse ki tarah stack par rakho. Jab tak baayein ki sabse lambi queue, average upar round, daayein ki sabse chhoti, average neeche round, se badi hai, dono ko jodo. Phir formula se har hisse ka position sum nikaalo.

## Code likho

Input padho, `countWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-queue-walks-until-settl-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf tab jodna jab baayan average chhota na ho. Log poore hote hain, aur `1 0 0 1 0` dikhata hai ki ye galat hai.

**Jo sum har chaal me ek badhta hai, wo chaalein chale bina unhe gin deta hai.**
