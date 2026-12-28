## Samasya

**Log ke har status code ke liye batao ki purana program kis code par kaam karta hai, aur har class ke jawab gino.**

```text
Input                 Output
4                     200
200 301 404 500       404
5                     400
200 404 429 201 503   200
                      500
                      0 2 0 2 1
```

`200` aur `404` jaane hue hain aur waise hi rehte hain. `429`, `201` aur `503` jaane hue nahi, isliye unki jagah `400`, `200` aur `500` aate hain. Pehle digit se class 2 mein do, class 4 mein do aur class 5 mein ek jawab hai.

## Samasya samjho

- Jawab log ke kram mein hi hone chahiye.
- Anjaan codes bhi gine jaate hain: unki class pehle digit se saaf hai.
- Jaane hue codes ki list khaali ho sakti hai.

> **Note:** Is rule se naye codes jud sakte hain aur purane program nahi tootte. Ye RFC 9110 ke section 15 mein hai. Browser ke network tab mein "Status" column har jawab ka code dikhata hai; wahan `304` aur `404` dhoondho.

## Hal tak pahuncho

### Example 1: ek chhoti shaam

Jaane hue codes `204` aur `404` hain; log `204 451 404 502` hai. `204` waisa hi rehta hai. `451` anjaan hai aur 4 se shuru hota hai: `400`. `404` waisa hi rehta hai. `502` ki jagah `500` aata hai. Ginti `0 1 0 2 1` hai.

**Kyun ye example?** Class 4 ke do jawabon ke saath alag vyavhaar hota hai, kyunki unmein se ek hi jaana hua hai.

### Brute force

Har jawab ke liye poori list dekho. 100000 jawab aur 500 codes par ye 50 million baar dekhna ho sakta hai. Yahan ye bhi chal jaata hai, par itna kaam zaroori nahi.

### Optimal

Jaane hue codes ko `Set` mein rakho; phir ek sawaal ek hi step hai. Pehla digit paane ke liye code ko 100 se bhaag do aur baaki chhod do. Digit guna 100 anjaan code ki jagah aata hai, aur digit minus 1 ginti ke array mein jagah hai.

## Code likho

Input padho, `readLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: `Math.round` se round karna. Wo `451` ko 5 bana deta hai, aur client ki galti server ki galti ban jaati hai. `Math.floor` sahi hai.

**Number nahi jaante to uske pehle digit par bharosa karo.**
