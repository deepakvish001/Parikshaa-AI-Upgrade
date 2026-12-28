## Samasya

**Ek HTTP reply ko text mein likho, sahi length ke saath aur sirf un parts ke saath jo usme hone chahiye.**

```text
Input                      Output
2                          "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: 7\r\n\r\nchai 10"
GET 200 OK                 "HTTP/1.1 201 Created\r\nContent-Length: 10\r\n\r\n₹40 🍛"
1
Content-Type: text/plain
"chai 10"
POST 201 Created
0
"₹40 🍛"
```

Rupee sign 3 bytes ka hai aur curry ki plate 4 ki, isliye doosri body 10 bytes ki hai, jabki dikhte 5 characters hain.

## Samasya samjho

- Khaali line tab bhi chahiye jab body nahi aati: wo batati hai ki headers khatam hue.
- Hamare roop mein length diye hue headers ke baad aati hai; web par alag alag headers ke kram se farq nahi padta.
- Body ka quote ya line end ek byte hai; sirf print hua JSON roop use do letters mein dikhata hai.

> **Note:** Browser tools ka network tab kholo aur kisi page par click karo: response headers mein aksar `Content-Length` dikhta hai. Iske rules RFC 9110 ke section 8.6 mein hain.

## Hal tak pahuncho

### Example 1: mehmaan ke liye mithai

`GET`, `200 OK`, koi header nahi, body `é₹`. Pehle status line aati hai. Body mein 2 + 3 = 5 bytes hain, isliye `Content-Length: 5`, phir khaali line, phir `é₹`. `HEAD` ke liye yahi text khaali line ke baad ruk jaata.

**Kyun ye example?** Do characters, paanch bytes: farq saaf dikhta hai.

### Brute force

Har character ka code point dekho aur uske 1 se 4 bytes jodo. Ye sahi hai aur kaafi tez bhi; bas likhna zyada padta hai.

### Optimal

Poori string ke bytes ki ginti maango. Phir do sawaal alag alag dekho: length jaati hai jab tak status 204 ya 304 na ho; body jaati hai jab length jaaye aur method `HEAD` na ho.

## Code likho

Input padho, `writeReply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `body.length` lagana. Saade English text par ye mahino chalta hai, aur pehla `₹` aate hi menu ka ant kat jaata hai.

**Length wahi ginti hai jo raaste par jaata hai, yaani bytes.**
