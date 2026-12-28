## Samasya

**Din ke har pal browser ke jar mein kaunsi cookies hain, aur kis kram mein?**

```text
Input                                       Output
7                                           token=A7 (/lunch) | menu=veg (/)
100 set token=A7; Max-Age=60; Path=/lunch   token=B2 (/lunch) | menu=veg (/)
110 set menu=veg                            token=B2 (/lunch)
120 show
130 set token=B2; Max-Age=60; Path=/lunch
160 show
170 close
170 show
```

Doosri `token` line ka naam aur path pehli jaisa hai, isliye wo usi cookie ko badalti hai: value `B2`, ant 190. Wo ab bhi `menu` se pehle hai. 170 par browser band hota hai aur sirf `token` bachti hai, jiska ant likha hai.

## Samasya samjho

- Jar ki entry naam aur path dono se milkar pehchani jaati hai.
- `Max-Age=0` wali line se site cookie ko delete karti hai.
- Jo number padha na jaaye wo kuch nahi badalta, par usi line mein pehle likha theek number gina jaata hai.

> **Note:** Browser ke developer tools kholo, Application ya Storage, Cookies: naam, value, path aur ant ek table mein dikhte hain. Asli browser host bhi dekhte hain aur zyada se zyada kuch mahine dete hain. Rules RFC 6265, section 5 mein hain.

## Hal tak pahuncho

### Example 1: lunch ka ek offer

0 par `a=1; Max-Age=10` aati hai aur phir `b=1`. 5 par `a=2; Max-Age=10` aati hai: `a` ab 15 par khatam hogi aur pehle hi khadi hai. 15 par wo chali gayi. 20 par `a=3` aati hai: jar `b` dikhata hai, phir `a`.

**Kyun ye example?** Wahi line 5 par cookie badalti hai aur 20 par nayi banati hai.

### Brute force

Array aur har `set` par poori search bhi sahi hai, aur chhote jar ke liye kaafi tez.

### Optimal

Line ko naam, value, path aur ek ant mein badlo; session cookie ko ant `Infinity` milta hai. Use `Map` mein naam aur path ke neeche rakho. JavaScript ka `Map` keys ko usi kram mein chalta hai jisme wo aayi, aur purani key ki nayi value apni jagah rehti hai. Usse pehle key delete karo agar uski cookie khatam ho chuki hai.

## Code likho

Ek `CookieJar` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a set, O(c) for a show with c cookies hai aur extra space O(c) hai.

Aam galti: Purani cookies ko sirf `show` mein chhupana. Mari hui entry `Map` mein rehti hai, aur usi naam ki nayi cookie ko aisi jagah milti hai jo uski nahi hai.

**Har cookie ka ek ant, har naam aur path ki ek key, aur row apna khayal khud rakhti hai.**
