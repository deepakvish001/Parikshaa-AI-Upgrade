## Samasya

**Pata karo ki helper kin times par request bhejta hai aur kyun rukta hai.**

```text
Input                    Output
2                        final 0 200 400
GET 200 5000 4 10000     final 0 3000
100 50 75 100
503 0 200 200
POST 1000 8000 5 60000
50 50 50 50 50
429:3 502 200 200 200
```

GET 0, 200 aur 400 par bhejta hai aur phir use achha jawab milta hai. POST 3000 ms rukta hai kyunki server ne maanga, aur 502 par ruk jaata hai kyunki dobara bhejne se do booking ho sakti hain.

## Samasya samjho

- `final` ka matlab success nahi hai: `404`, ya `POST` par `502`, wo bhi final hai.
- `tries` mein pehli request bhi gini jaati hai.
- Percent sirf helper ke apne wait par lagta hai, server ke wait par kabhi nahi.

> **Note:** Header ka naam `Retry-After` hai (RFC 9110, section 10.2.3); browser tools ke network tab mein dikh jaata hai. RFC ye bhi batata hai ki kaunse methods aaram se dobara bheje ja sakte hain (section 9.2.2). Isme seconds ki jagah date bhi ho sakti hai; wo humne chhod diya.

## Hal tak pahuncho

### Example 1: thaka hua server

Base 100, cap 300, percents 100, 100, 50, 50, aur server hamesha 503 kehta hai. Waits: 100, phir 200, phir 300 ka aadha (400 kat gaya) yaani 150. Tries 0, 100, 300 aur 450 par hain.

**Kyun ye example?** Isse dikhta hai ki cap percent se pehle lagta hai: 400 ka aadha 200 hota, jo alag time hai.

### Brute force

Har wait ke liye `base` se shuru karke phir double karo. 60 tries mein ek case ke kareeb 1,800 chhote steps hain, yahan kaafi fast, bas bekaar mehnat.

### Optimal

Poora wait saath rakho aur har try ke baad double karo, `cap` se upar kabhi nahi. Har jawab par statement ke order mein chaar sawaal poocho. Apne wait aur header ke wait, dono milliseconds mein, mein se bada time mein jodo.

## Code likho

Input padho, `knockAgain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(tries) hai aur extra space O(1) hai.

Aam galti: `base << k` use karna. 31 baar double hone ke baad number 32 bits se bahar jaata hai aur negative ya zero ban jaata hai, aur helper bina ruke khatkhatata hai.

**Har baar zyada ruko, par aakhri baat server ki maano.**
