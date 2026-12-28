## Samasya

**Har request ka jawab kaunsi shop deti hai, kya uske paas gaana hai, aur kitna time lagta hai?**

```text
Input     Output
2 2 2 6   0 miss 220
20 50     0 hit 20
60 30     1 miss 130
200 100   1 hit 50
get 0 7   1 miss 150
get 0 7
get 1 7
close 0
get 0 7
get 0 8
```

Town 1 us gaane ke liye 130 ms deta hai jo shop 0 ke paas pehle se hai, kyunki har shop apne liye khud laati hai.

## Samasya samjho

- Shop pehle chuni jaati hai, gaana baad mein dekha jaata hai.
- Hit bhi gaane ko "abhi maanga gaya" bana deta hai.
- Shop band karne se uski requests rukti hain, uske gaane waise hi rehte hain.

> **Note:** Browser tools ke Network tab mein kai sites `Age` ya `X-Cache` jaise headers dikhati hain, jo batate hain ki paas ke server ke paas file thi ya nahi. `X-Cache` naam ek aadat hai, standard nahi.

## Hal tak pahuncho

### Example 1: do gaanon ki shelf

Ek shop, `room` 2, delay 10, origin 90. Gaane 5, 6, 5, 8, 6 maange jaate hain. 5 aur 6 laaye jaate hain: har ek 100. 5 hit hai: 10. Gaane 8 ko jagah chahiye, aur 6 doosre 5 se pehle maanga gaya tha, isliye 6 hat jaata hai: 100. Gaana 6 phir laaya jaata hai: 100.

**Kyun ye example?** Jo gaana pehle aaya use hataate to 5 hat jaata aur aakhri request hit ho jaati.

### Brute force

30000 misses mein har ek par 30000 tak gaane dhoondhna 900 million steps hai.

### Optimal

Har request par shops ko ek baar dekho, zyada se zyada 20 steps. Har shop ko ek `Map` do. Hit par gaana delete karo, bhari jagah wale miss par pehli key delete karo. Phir gaana daalo, jo use ant mein rakhta hai.

## Code likho

Ek `Shops` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · s) hai aur extra space O(s · room) hai.

Aam galti: Hit par pehle `delete` kiye bina `set` karna. Value badal jaati hai, par key apni purani jagah par rehti hai.

**Maange gaye gaane ko har baar ant mein le jao, to jo sabse aage hai wahi hataane wala hai.**
