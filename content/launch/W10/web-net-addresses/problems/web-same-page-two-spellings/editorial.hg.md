## Samasya

**Har saved link ke liye list ki pehli entry dhoondho jo wahi address hai.**

```text
Input                           Output
1                               1 1 3 1
4                               2
HTTP://Gram.Example:80/patra
http://gram.example/patra#top
http://gram.example/suchi
http://gram.example/%70atra
```

Entries 1, 2 aur 4 sab `http://gram.example/patra` ban jaati hain; sirf `suchi` alag page hai.

## Samasya samjho

- Ye steps zyada daava nahi karte: baad mein alag dikhne wali entries bhi ek hi page dikha sakti hain, par sirf address se ye pata nahi chalta.
- `%2F` coded rehta hai kyunki saada `/` path ko pieces mein kaatta hai aur coded wala nahi.
- `+` aur `%2B` bhi alag text hain.

> **Note:** RFC 3986 ke sections 6.2.2 aur 6.2.3 mein ye steps hain. Browser cache, search engine aur link checker ko inki zaroorat hoti hai. Browser ke console mein `new URL("HTTP://K.test:80").href` likho, kuch steps dikh jaayenge.

## Hal tak pahuncho

### Example 1: ek page ki do spellings

`HTTPS://Zila.test:443/x/%2E%2E/%7Er` se `https://zila.test/x/%2E%2E/%7Er` banta hai, phir `/x/../~r`, phir `/~r`. Entry `https://zila.test/~r` wahi hai.

**Kyun ye example?** Coded dots dikhate hain ki decode karna saaf karne se pehle kyun aata hai.

### Brute force

Har taiyaar text ko pehle ki saari entries se milao. 40,000 alag entries par ye 800 million tulna hain.

### Optimal

Har address ko ek tay roop do. Tab ek hi address hona matlab ek hi text hona, aur `Map` ek step mein batata hai "pehle dekha?". Jagah tabhi rakho jab text naya ho, taaki pehli entry bani rahe.

## Code likho

Input padho, `samePages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * L) hai aur extra space O(n * L) hai.

Aam galti: Poore address par `toLowerCase` ya `decodeURIComponent` lagana. Pehla `/Ab` ko `/ab` se mila deta hai, doosra `%2F` ko slash bana deta hai.

**Spellings mat milao; ek tay roop milao.**
