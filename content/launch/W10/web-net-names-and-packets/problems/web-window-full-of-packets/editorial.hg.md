## Samasya

**Aakhri packet kab acknowledge hota hai, kitni sendings lagti hain, aur zyada se zyada kitne packets open the?**

```text
Input         Output
1             14 4 2
3 2 2 6 1 2
```

Yahan ek khona mehenga hai: uske bina sab tick 8 par teen sendings mein khatam ho jaata.

## Samasya samjho

- Sender ko packet bhejne ke `2d` ticks baad hi pata chalta hai ki wo ho gaya.
- Ek acknowledgement kai packets ek saath poore kar sakta hai.
- Dobara bhejne ko window mein jagah nahi chahiye, kyunki wo packet pehle se open hai.

> **Note:** Ek timer aur uska phir start hona RFC 6298, section 5 jaisa hai; window aur acknowledgement RFC 9293 mein hain. Wireshark mein "TCP Retransmission" dhoondho.

## Hal tak pahuncho

### Example 1: teen ki window mein ek khoyi baalti

Teen packets, `w = 3`, `d = 1`, `limit = 4`, sending 1 kho jaati hai. Packets 1, 2, 3 ticks 0, 1, 2 par nikalte hain. Packets 2 aur 3 pahunchte hain, aur dono jawab 1 kehte hain. Timer tick 0 se chal raha hai, isliye packet 1 tick 4 par dobara jaata hai aur 5 par pahunchta hai. Ab receiver ke paas teeno hain, aur jawab 4 wapas 6 par aata hai: `6 4 3`.

**Kyun ye example?** Isme bina khabar wala jawab bhi dikhta hai, aur ek jawab jo teen packets poore karta hai.

### Brute force

Har arrival par 1 se pehla missing packet dhoondhne mein har aane wale packet ke liye 2000 tak steps lagte hain.

### Optimal

Har tick par kya nikla ye rakho, aur arrivals ke liye `d` ticks peeche dekho. Receiver ka pehle missing packet wala pointer sirf aage badhta hai. Sender `base`, agla naya number aur timer start hone ka tick rakhta hai. Teeno steps diye gaye kram mein karo. In limits mein ek million se kam ticks hote hain.

## Code likho

Input padho, `runWindow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T + n) hai aur extra space O(T + n) hai.

Aam galti: Timer ko galat waqt par phir start karna: har sending ke saath, ya aise jawab par jo kuch naya nahi laata.

**Dono taraf ko alag rakho, tick ke andar ka kram rakho, baaki apne aap ho jaata hai.**
