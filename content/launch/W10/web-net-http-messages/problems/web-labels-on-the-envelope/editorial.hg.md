## Samasya

**Message ki header lines padho aur har pooche gaye name ki value ya values do.**

```text
Input                      Output
1                          [hi, en]
6                          [seat=4]
Content-Type: text/html    [day=Mon, Tue]
Accept-Language: hi        [10:30]
Set-Cookie: seat=4         none
accept-language:   en      [text/html]
set-cookie: day=Mon, Tue
Pickup:10:30
5
Accept-Language
SET-COOKIE
pickup
Weight
content-type
```

`Accept-Language` aur `accept-language` ek hi name hain, isliye jawab `hi, en` hai. Dono cookies alag rehti hain, aur doosri ke andar apna comma hai. `Pickup` ki value `10:30` hai, kyunki sirf pehla `:` name ko khatam karta hai.

## Samasya samjho

- Khaali value bhi value hai: `[]` aur `none` alag jawab hain.
- Ek hi name dobara, doosre letters mein, poocha ja sakta hai.
- Values apne capital aur small letters rakhti hain.

> **Note:** Browser ke console mein `Headers` yahi kaam karta hai: `append` values jodta hai, aur `getSetCookie()` cookies alag alag deta hai. Uska `get("set-cookie")` unhe jod deta hai, jo yahan nahi chahiye. Rules RFC 9110 ke sections 5.1 se 5.5 mein hain.

## Hal tak pahuncho

### Example 1: pahaadon ko jaata parcel

Lines hain `Care: glass`, `care:  dry`, `Set-Cookie: a` aur `SET-COOKIE: b`. Dabbe `care` ko `glass` milta hai, phir `dry`. Dabbe `set-cookie` ko `a`, phir `b`. `CARE` poocha to `[glass, dry]` chhapta hai; `Set-Cookie` poocha to `[a]` aur `[b]`.

**Kyun ye example?** Har name do baar aata hai, aur dono dabbe alag tarah se padhe jaate hain.

### Brute force

Har pooche gaye name ke liye saari lines par chalo. 20000 lines aur 20000 names par ye 400 million baar kaatna hoga.

### Optimal

Har line ek hi baar padho. Pehle `:` par kaato, name ko small letters mein lao, value ko trim karo aur `Map` mein us name ki list mein push karo. Phir ek sawaal bas ek look-up hai. Aam name ki list jodo, aur `set-cookie` ki list waisi hi return karo.

## Code likho

Input padho, `askLabels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L + q) hai aur extra space O(L) hai.

Aam galti: Dabbon ke liye saada object `{}` lena. Wo `constructor` jaise names pehle se jaanta hai, isliye us name ka header bigad jaata hai. `Map` sach mein khaali shuru hota hai.

**Names ko ek roop mein lao, har value ek baar rakho, aur jodne ka faisla ant mein karo.**
