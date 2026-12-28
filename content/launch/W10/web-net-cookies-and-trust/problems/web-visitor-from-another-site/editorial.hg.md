## Samasya

**Har request ke saath browser bank ki kaunsi cookies bhejta hai?**

```text
Input                                                           Output
2 4 5                                                           lang ad
example co.example                                              ad
sid Strict yes                                                  sid lang ad
lang Lax no                                                     ad
ad none yes                                                     sid lang ad
old None no
GET move https://coupon.test https://bank.co.example
GET part https://coupon.test https://bank.co.example
GET part https://help.bank.co.example https://bank.co.example
GET part https://coupon.co.example https://bank.co.example
POST move - https://bank.co.example
```

Coupon site ka click ek `GET` hai jo bar badalta hai, isliye `lang` jaati hai aur `sid` nahi. Image ke roop mein `lang` bhi rukti hai. `help.bank.co.example` se same site hai aur sirf `old` nahi jaati.

## Samasya samjho

- `None` jo secure nahi, wo browser ke liye hai hi nahi, apni site ke liye bhi nahi.
- `secure` dekhta hai ki request kahan jaati hai; same site dono siron ko dekhta hai.
- Host apne site name se kai parts lamba ho sakta hai.

> **Note:** Is rule ke bina koi paraya page aapke login se paise bhej sakta: is attack ko CSRF kehte hain. Browser ke developer tools mein Cookies ke neeche SameSite column dikhta hai. Endings ki asli list Public Suffix List hai.

## Hal tak pahuncho

### Example 1: homework ka portal

Endings `test` aur `edu.test`. `m.gita.edu.test` ke liye `m.gita.edu.test`, `gita.edu.test`, `edu.test` dekho: teesri list mein hai. Ek part aur lagao to `gita.edu.test`. Host `www.gita.edu.test` ka bhi yahi naam hai, isliye wo ek site hain; `ravi.edu.test` doosri hai.

**Kyun ye example?** Sirf aakhri do parts lene se teeno ke liye `edu.test` milta.

### Brute force

Har host ko har ending se milao: 5000 endings guna 8000 requests yaani 40 million text checks, dono siron ke liye.

### Optimal

Host mein thode hi parts hote hain. Unhe aage se kaato aur har baar `Set` se poocho; pehla hit sabse lambi ending hai. Phir tay kram mein faisla karo: jo ja hi nahi sakti, same site, aur ant mein word.

## Code likho

Input padho, `cookiesSent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (d + c)) with d parts in a host hai aur extra space O(e) hai.

Aam galti: Aakhri do parts ko site maan lena. `bank.example` ke liye chalta hai, par `co.example` ke neeche ajnabiyon ko jod deta hai.

**Pehle poocho kaun pooch raha hai, phir cookie ke apne word ko faisla karne do.**
