## Samasya

**Har request ko redirect se redirect tak follow karo aur batao ki aakhri kaisi thi, ya redirects zyada the.**

```text
Input                                                  Output
3 3                                                    200 GET https://school.test/desk no no
https://ration.test/form 302 /new                      200 PUT https://school.test/desk yes no
https://ration.test/new 308 https://school.test/desk   200 GET https://ration.test/ no no
http://ration.test/ 301 https://ration.test/
POST https://ration.test/form yes yes
PUT https://ration.test/form yes yes
GET http://ration.test/ no yes
```

Pehli request school par bina body aur pass ke `GET` ban kar pahunchti hai, doosri ab bhi apni body ke saath `PUT` hai.

## Samasya samjho

- Sirf status se redirect nahi banta; location bhi chahiye.
- `304` ka matlab hai "tumhari copy ab bhi theek hai", isliye wahan kuch follow nahi hota.
- Pass ek origin se juda hai: doosra scheme ya port bhi doosra origin hai.

> **Note:** Network tab mein "Preserve log" on karo aur koi form bhejo: aksar ek `302` ya `303` dikhega aur phir ek `GET`. Browser ke rules Fetch standard mein "HTTP-redirect fetch" ke neeche hain.

## Hal tak pahuncho

### Example 1: badla hua ration card

Body aur pass wali `PATCH` `https://a.test/1` par jaati hai, jo `301` se `/2` bhejta hai. Sirf `POST` badalta, isliye sab waisa hi rehta hai. `/2` `303` se `http://a.test/3` bhejta hai: method `GET` banta hai, body jaati hai, aur `https` se `http` hone par pass bhi. `/3` table mein nahi hai: `200`.

**Kyun ye example?** Method aur pass, dono ke rules do hi steps mein kaam karte dikhte hain.

### Brute force

Rules chalao aur table ko line line dhoondho. 5,000 requests, har ek mein 21 baar, aur 8,000 lines: 800 million se zyada tulna.

### Optimal

Rules mein koi chaal nahi, bas dhyaan chahiye. Table ek baar map mein daalo, phir har request zyada se zyada 21 baar jaldi se dekhti hai. Pehle dekho redirect hai ya nahi, phir limit, phir method badlo, phir address, phir pass.

## Code likho

Input padho, `followAll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + q) hai aur extra space O(m) hai.

Aam galti: Naye origin ko sabse pehle wale se milana. Jo request ghoom kar ghar lautti hai use pass wapas mil jaata, jabki use wahan kisi doosre server ne bheja ho sakta hai.

**Raaste mein body aur pass kho sakte hain, par wapas kabhi nahi milte.**
