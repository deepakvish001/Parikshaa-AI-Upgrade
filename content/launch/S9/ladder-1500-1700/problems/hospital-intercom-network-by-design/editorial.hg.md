## Samasya

**Aisa tree banao jiska sabse lamba path `d` cables ka ho aur jisme theek `l` leaves hon, ya batao ki namumkin hai.**

```text
Input   Output
9 4 5   1 2
        2 3
        3 4
        4 5
        3 6
        6 7
        3 8
        3 9
```

d = 4 par line 1-2-3-4-5 me 5 rooms lagte hain aur 2 end rooms milte hain. Baaki 4 rooms room 3 par 3 branches banate hain, jisse 5 end rooms ho jaate hain.

## Samasya samjho

- `d` length ki call ka matlab hai koi do rooms `d` cables door hain aur koi usse door nahi.
- End room me ek cable hota hai.
- Network ek tree hai.

> **Note:** d cables ke sabse lambe path wale har tree me aisi line hoti hai, aur line me pehle se 2 end rooms hain.

## Hal tak pahuncho

### Example 1: alag length ki branches

n = 10, d = 4 aur l = 4 lo. Line me 5 rooms lagte hain aur 2 branches ke liye 5 bachte hain. Har branch me 2 rooms aa sakte hain, to sirf 4 fit hote hain. Jawab -1 hai.

**Kyun ye example?** Isse dikhta hai ki bache rooms zyada bhi ho sakte hain, sirf kam nahi.

### Brute force

n rooms par har tree try karo. Unki ginti n ki power n - 2 jaisi badhti hai, to sirf chhote n par chalta hai.

### Optimal

Line ke beech wale room par latki branch zyada se zyada d/2 rooms lambi ho sakti hai, warna koi call d se lambi ho jaati hai. Beech wala room sabse lambi branches deta hai, to sab wahin latkao. l - 2 branches hain, har ek me 1 se d/2 rooms. Isliye tabhi mumkin hai jab n - d - 1 bache rooms l - 2 aur (l - 2) times d/2 ke beech hon.

## Code likho

Input padho, `buildNetwork` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hospital-intercom-network-by-d-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: branch ko poori line jitna lamba hone dena, ya bhoolna ki har branch ko kam se kam ek room chahiye.

**Pehle sabse lamba path tay karo, phir poochho us par kitna latak sakta hai.**
