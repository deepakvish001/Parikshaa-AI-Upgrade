## Samasya

**Kya page ka script answer padh sakta hai, aur kya browser ko pehle poochna pada?**

```text
Input                                                Output
4                                                    same origin
https://school.example/result                        allowed
GET https://school.example:443/marks yes             blocked: answer
0                                                    allowed after preflight
404 0
0
https://school.example/result
GET https://data.board.example/marks no
1
Accept: application/json
404 0
1
Access-Control-Allow-Origin: *
https://school.example/result
GET https://data.board.example/marks yes
0
404 0
1
Access-Control-Allow-Origin: *
http://school.example
DELETE https://data.board.example/marks/7 no
0
204 2
Access-Control-Allow-Origin: http://school.example
Access-Control-Allow-Methods: PUT, DELETE
1
Access-Control-Allow-Origin: http://school.example
```

Case 1 ek hi origin hai. Case 2 aur 3 simple requests hain, reply dono mein `*`; sirf bina credentials wali padh sakti hai. Case 4 pehle poochta hai aur `DELETE` list mein milta hai.

## Samasya samjho

- Preflight mana hone ka matlab hai ki asli request nikalti hi nahi.
- `blocked: answer` alag hai: server apna kaam kar chuka, bas script result nahi padh sakta.
- `GET`, `HEAD` aur `POST` ko methods ki list mein hona zaroori nahi.

> **Note:** Ise CORS kehte hain. Browser ka console answer rokte waqt chhoote hue header ka naam batata hai, aur network panel mein `OPTIONS` wali line preflight hai. Rules Fetch standard mein hain. Browser ke bahar ka program inhe nahi maanta.

## Hal tak pahuncho

### Example 1: hostel ka ek form

Page `http://hostel.test:3000` bina credentials ke `http://mess.test` ko `application/json` ke saath `POST` bhejta hai. Type simple nahi, isliye preflight jaata hai. Reply: status 200, origin `*`, headers `Content-Type`. Sab theek. Asli answer mein allow-origin hai hi nahi: `blocked: answer`.

**Kyun ye example?** Wahi check dono replies par chahiye.

### Brute force

Statement ko line by line follow karna hi kaafi tez hai; ek case mein thode hi headers hain. Mehnat har comparison sahi karne mein hai.

### Optimal

Har rule ko apna function do. `originOf` origin ka ek text banata hai, isliye milana `===` hai. `passes` ek reply check karta hai aur dono ke liye call hota hai. Jo headers harmless nahi unke naam ek list hain; khaali list aur simple method matlab preflight nahi. Ek variable batata hai ki `*` mein taakat hai ya nahi.

## Code likho

Input padho, `mayRead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a case of s characters hai aur extra space O(s) hai.

Aam galti: `*` se `Authorization` ko cover hone dena, ya cookies saath hone par bhi use taakat dena.

**Teen baatein poocho: same origin hai, pehle poochna hai, aur kya isi answer mein mera naam hai?**
