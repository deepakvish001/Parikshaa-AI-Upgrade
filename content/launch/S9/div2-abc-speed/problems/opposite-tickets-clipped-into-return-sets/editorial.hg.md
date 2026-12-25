## Samasya

**Ulte tickets ke zyada se zyada pairs batao, har ticket ek hi baar.**

```text
Input   Output
5       2
3 8
8 3
5 6
6 5
2 9
```

3 se 8 aur 8 se 3 wale tickets ek set hain. 5 se 6 aur 6 se 5 wale bhi. 2 se 9 ka koi partner nahi, to jawab 2.

## Samasya samjho

- Ticket ki ek direction hoti hai, to `A` se `B` aur `B` se `A` alag hain.
- Ek set ko dono direction ka ek ek ticket chahiye.
- Jo ticket ek baar lag gaya wo dobara nahi lagta.

> **Note:** Alag routes ek doosre ki madad nahi karte. Ek route par sets ki ginti dono direction counts me se chhoti wali hai.

## Hal tak pahuncho

### Example 1: barabar nahi wali directions

Tickets lo 1 se 2, 1 se 2, 2 se 1, 1 se 2. Pehle do wait karte hain. Teesre ko 1 se 2 wala waiting ticket milta hai, to sets 1 hua. Chauthe ko 2 se 1 wala kuch nahi milta, wo wait karta hai. Jawab 1.

**Kyun ye example?** Teen tickets ek taraf jaate hain aur sirf ek wapas aata hai. Saare ulte pairs ginoge to 3 aayega.

### Brute force

Har unused ticket ke liye baad ke tickets me ulta dhoondho. 50000 tickets par ye karib ek billion checks hain.

### Optimal

Map me rakho ki har direction ke kitne tickets wait kar rahe hain. Ticket aaye to ulti direction dekho. Uska count zero se bada hai to ek ghatao aur ek set jodo. Warna is ticket ko apni direction me jodo. Partner turant lena safe hai, kyunki ek direction ke saare waiting tickets ek jaise hain.

## Code likho

Input padho, `returnSets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:opposite-tickets-clipped-into-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ulti direction ka poora count jod dena. Isse ek ticket kai sets me gin jaata hai.

**Ulton ko jodna ho to waiting walon ko gino aur har ek ko ek hi baar use karo.**
