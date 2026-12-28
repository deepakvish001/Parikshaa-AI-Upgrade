## Samasya

**Har packet kis router par khatam hota hai, aur kyun?**

```text
Input              Output
3 4                2 delivered
2                  2 no route
10.5.0.0/16 2      3 hop limit
10.0.0.0/8 3       3 delivered
1
10.5.1.0/24 here
2
10.9.0.0/16 here
10.0.0.0/8 1
1 10.5.1.20 5
1 10.5.2.20 5
1 10.7.0.1 4
3 10.9.4.4 2
```

Teesre packet ko do aisi tables milti hain jo ek doosre ki taraf bhejti hain. Uska limit 4 chaar routers mein khatam ho jaata hai, isliye wo router 3 par rukta hai.

## Samasya samjho

- Bada `p` matlab chhota block, yaani wo line jagah ko behtar jaanti hai.
- Table mein line ki jagah ka koi matlab nahi.
- Sirf aage dene mein hop lagta hai; deliver karne mein nahi.

> **Note:** `traceroute` isi rule se chalta hai. Wo 1, 2, 3, … limit wale packets bhejta hai, aur jo router packet giraata hai wo wapas likhta hai. Rules RFC 1812 mein hain; IPv4 mein limit ka naam TTL hai.

## Hal tak pahuncho

### Example 1: ek gaon ka parcel

Router 1 `10.0.0.0/8` ko 2 par aur `10.3.0.0/16` ko 4 par bhejta hai. 10.3.0.9 ka packet, limit 2, dono mein aata hai, aur 16 bada hai 8 se. Limit 1 hota hai aur packet router 4 par jaata hai. Uski line mein `here` hai, isliye 1 bachte hue deliver ho jaata hai.

**Kyun ye example?** Isme router ke dono faisle dikhte hain: kaunsi line, aur packet aage ja sakta hai ya nahi.

### Brute force

Har router par har line dekho: zyada se zyada 1000 · 255 · 40, lagbhag 10 million comparisons.

### Optimal

Itna kaafi tez hai, isliye chaalaaki nahi, dhyaan chahiye. Ek pass mein sabse bade `p` wali cover karne wali line rakho. Phir bataye kram mein poocho: line nahi, `here`, limit khatam, aage badho. Pehle bits ko 2^(32 − p) se divide karke aur neeche round karke milao. Dekhe hue routers yaad rakhne ki zaroorat nahi, kyunki limit har chakkar khatam kar deta hai.

## Code likho

Input padho, `carry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · L · m) hai aur extra space O(1) hai.

Aam galti: JavaScript ke bit operators 32-bit numbers par chalte hain. 32 ka shift kuch nahi karta, isse `/0` toot jaata hai, aur `&` bade address ko negative bana sakta hai.

**Sabse sateek line raasta dikhati hai, aur hop limit uska kharch deta hai.**
