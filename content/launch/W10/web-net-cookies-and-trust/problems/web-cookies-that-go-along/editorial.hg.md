## Samasya

**Har request ke host, path aur scheme par kaunsi rakhi cookies fit hain, aur wo kis kram mein jaati hain?**

```text
Input                                      Output
4 4                                        Cookie: draft=5; lang=hi; seat=7
lang=hi zila.example wide / any            Cookie: lang=hi; pass=q9
seat=7 tax.zila.example exact / any        Cookie: lang=hi
draft=5 tax.zila.example exact /form any   none
pass=q9 zila.example exact / secure
https tax.zila.example /form/new
https zila.example /
http zila.example /help
https gaon.test /
```

`draft` teeno mein sabse nayi hai, par uska path sabse lamba hai, isliye wo pehle hai. `lang` aur `seat` dono ka path `/` hai, isliye umar faisla karti hai.

## Samasya samjho

- `wide` ka matlab hai ki server ne `Domain` attribute likha tha; uske bina cookie sirf ek host ki hai.
- Cookie apne domain se upar wale host par kabhi nahi jaati.
- Server ko sirf names aur values dikhte hain, domain ya path nahi.

> **Note:** Browser ke tools mein Application phir Cookies mein Domain, Path aur Secure ke columns dikhte hain. Aage dot wala domain wide hai. Rules RFC 6265, section 5 mein hain. Wo kram ki sirf salaah deta hai, isliye server ko us par nirbhar nahi rehna chahiye.

## Hal tak pahuncho

### Example 1: bagal wali dukaan

`mela.test` ki ek wide cookie, path `/toys`, aur request `https://hall.mela.test/toys/cars`. Host `.mela.test` par khatam hota hai: fit. Path `/toys` se shuru hota hai aur agla character `/` hai: fit. `/toyshop` par agla character `s` hai, isliye cookie ruk jaati hai.

**Kyun ye example?** Yahan wahi shuruaat ek baar fit hai aur ek baar nahi.

### Brute force

Saari cookies dekho aur fit hone walon mein se baar baar sabse lamba path chuno. 300 cookies par ye har request ke liye 90,000 steps tak hai.

### Optimal

Teen checks kaafi hain. Host: barabar, ya wide aur dot aur domain par khatam. Path: barabar, ya aisi shuruaat jo `/` par rukti hai. Scheme: secure cookies ke liye `https`. Phir fit hone walon ko path ki length se sort karo. Input umar ke kram mein hai, aur stable sort barabar length par wahi kram rakhta hai.

## Code likho

Input padho, `cookieLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · c log c) hai aur extra space O(c) hai.

Aam galti: Host ke ant mein sirf letters dekhna. Tab `myzila.example` ko `zila.example` ki cookies mil jaati hain, aur koi anjaan unhe padh sakta hai.

**Names aur paths ki seema hoti hai, dot aur slash; sirf seema par compare karo.**
