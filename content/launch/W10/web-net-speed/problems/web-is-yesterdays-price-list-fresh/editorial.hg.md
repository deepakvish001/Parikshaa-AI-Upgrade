## Samasya

**Kya ye cache list rakh sakti hai, aur kya abhi bina pooche apni copy use kar sakti hai?**

```text
Input                                  Output
5                                      use
own 10 30 max-age=60                   ask
own 0 90 max-age=60                    use
shared 0 90 max-age=60, s-maxage=300   not stored
shared 0 5 private, max-age=60         not stored
own 0 5 no-store
```

Lines 2 aur 3 dono 90 seconds purani hain; sirf shared cache ke paas dekhne ko lambi lifetime hai.

## Samasya samjho

- `not stored` sirf directives aur jagah par depend karta hai, age par kabhi nahi.
- `no-cache` ka matlab ye nahi ki kuch nahi rakha jaata. Matlab hai: har use se pehle poocho.
- Aate waqt ki age abhi ki age ka hissa hai.

> **Note:** Browser tools ke Network tab mein kisi file par click karo aur uske jawab mein `Cache-Control` aur `Age` padho. Rules RFC 9111, sections 4.2 aur 5.2 mein hain.

## Hal tak pahuncho

### Example 1: office ki shelf par ek list

Jagah shared hai, `age` 40 hai, `passed` 50 hai, value `Max-Age=80, public` hai. Rakhne par koi rok nahi. `s-maxage` nahi hai, isliye lifetime 80 hai. List 40 + 50 = 90 seconds purani hai, 80 se kam nahi: `ask`.

**Kyun ye example?** Akela 40 ya akela 50 limit paar nahi karta, sirf dono ka jod karta hai.

### Brute force

Har naam ke liye text mein alag se dhoondhna bhi chalta hai, par `mode=private` ke andar `private` mil jaana aasaan hai.

### Optimal

Value ko commas par kaato, spaces hatao, `=` par kaato aur chhote letters wala naam uski value ke saath `Map` mein rakho. Phir chaaron rules diye gaye kram mein likho, har ek `return` ke saath. Shuru mein aisi lifetime rakho jisse koi age kam na ho sake, to missing lifetime ke liye alag case nahi chahiye.

## Code likho

Input padho, `checkCopy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: Do lifetimes mein se chunne ke liye `s || m` likhna. Wahan number 0 missing maana jaata hai, par 0 ki lifetime ek asli order hai.

**Pehle text ko table mein padho, phir sirf table se faisla karo.**
