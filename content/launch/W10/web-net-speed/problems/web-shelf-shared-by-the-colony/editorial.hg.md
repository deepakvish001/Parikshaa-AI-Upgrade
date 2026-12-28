## Samasya

**Aisa saajha cache banao jo rules ke hisaab se stored answers de, check kare, renew kare aur phenke.**

```text
Input                                              Output
8                                                  miss v1.hi 900
SET 0 /news v1 900 60 30 accept-language           miss v1.en 900
GET 5 /news accept-language=hi                     hit v1.hi 0
GET 20 /news accept-language=en                    stale v1.hi 1000
GET 50 /news user-agent=phone accept-language=hi   hit v2.hi 0
SET 55 /news v2 1000 60 30 accept-language         miss v2.en 1000
GET 70 /news accept-language=hi                    4
GET 71 /news accept-language=hi
GET 110 /news accept-language=en
```

50 par phone wale reader ko stored Hindi page milta hai, kyunki `user-agent` `vary` mein nahi hai. 70 par reader ko turant milta hai, phir bhi agle ke liye origin se 1000 bytes aate hain.

## Samasya samjho

- Jo tag return karte ho wo reader ko mila hua hai, abhi store hua nahi.
- `stale` line mein 0 bytes ho sakte hain: origin ne `304` kaha.
- 404 ya 500 wale `sent` ne origin par kuch nahi badla, isliye kuch nahi phenkna.

> **Note:** Browser tools ke network tab mein `Cache-Control`, `ETag`, `Vary` aur `Age` dekho. Rules RFC 9111 (sections 4.1, 4.3 aur 4.4) se hain aur `stale-while-revalidate` RFC 5861 se. Asli background answer ko aane mein thoda time lagta hai.

## Hal tak pahuncho

### Example 1: ek shaant page

`life` 10, `swr` 5, 0 par `v1` store hua. 9 par: `hit`. 12 par: `stale v1`, aur origin 304 kehta hai, isliye age phir 0. 21 par age 9 hai: `hit`.

**Kyun ye example?** Second 0 ka answer 21 par bhi chalta hai kyunki 12 ke sawaal ne use renew kiya.

### Brute force

Ek list rakho aur har stored answer ko request se compare karo. Hazaaron URLs hon to har request poori list par chalti hai.

### Optimal

Kaunse headers matter karte hain ye sirf stored answer se pata chalta hai, isliye pehle URL dhoondho aur uska `vary` padho. In headers ki values andar ke map ki key hain. Phir age teen raaston mein se ek chunti hai, aur reply ek hi jagah sambhalta hai: `304` renew, `200` replace.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Request ke saare headers key mein daalna. Tab lagbhag har reader ki apni copy hoti hai aur shelf ka khaas fayda nahi.

**Answer khud batata hai ki use kaun share kare, kab tak, aur kaise check kare.**
