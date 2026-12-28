## Samasya

**Pata karo request kisne bheji, phir ye ki wo insaan us path ko dekh sakta hai ya nahi.**

```text
Input                              Output
2 1 6                              200 asha
asha /gate,/store lamp 7           403
ravi /gate moon                    401
k-81 asha 100                      200 asha
10 /store Basic YXNoYTpsYW1wIDc=   401
20 /store Basic cmF2aTptb29u       401
30 /gate Basic cmF2aTpzdW4=
40 /gate Bearer k-81
120 /gate Bearer k-81
50 /gate -
```

Ravi ko sahi password par `403` milta hai aur galat par `401`. 120 par token khatam ho chuka hai, isliye server bhejne wale ko ab nahi jaanta.

## Samasya samjho

- `401` aur `403` do alag sawaalon ke jawab hain.
- Scheme `basic`, `Basic` ya `BASIC` likha ho sakta hai.
- Token ek chaabi hai: jiske paas hai, wahi uska maalik maana jaata hai.

> **Note:** Browser ka network tab kholo aur request headers dekho. Asli `401` jawab mein `WWW-Authenticate` header bhi hota hai jo batata hai ki server ko kaunsa scheme chahiye. Kuch servers `403` ki jagah `404` dete hain, taaki page hone ki baat chhupi rahe. Asli servers password ko saade text mein nahi rakhte; wo ek slow hash rakhte hain.

## Hal tak pahuncho

### Example 1: ghadi jaisa password

User `mini` ka password `6:15` hai, aur uski list mein `/lift` hai. Code mein `mini:6:15` hai. Pehla colon jagah 4 par hai, isliye name `mini` aur password `6:15`. Ye sahi hai. Path `/roof` uski list mein nahi, isliye jawab `403` hai.

**Kyun ye example?** Is jodi mein do colons hain, aur sirf pehla wala border hai.

### Brute force

Har request ke liye users ya tokens ki list shuru se dhoondho. 10,000 requests aur 3,000 users par ye 30 million comparisons hain.

### Optimal

Scheme kaato, use chhote letters mein karo. `Basic` ke liye code padho, pehle colon par kaato aur name dhoondho. `Bearer` ke liye token dhoondho aur times compare karo. Koi name na nikle to `401` do. Tabhi us insaan ke set mein path dekho.

## Code likho

Input padho, `gateAnswer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(u + k + q) hai aur extra space O(u + k) hai.

Aam galti: Path pehle check karna. Tab anjaan aadmi jaan jaata hai ki kaunse names hain aur wo kya khol sakte hain.

**Pehle kaun, phir ijaazat.**
