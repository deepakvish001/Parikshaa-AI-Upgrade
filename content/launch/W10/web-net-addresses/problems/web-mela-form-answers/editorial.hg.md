## Samasya

**Packed form text padho aur har pooche gaye name ki saari values kram se do.**

```text
Input                                              Output
1                                                  ["bangles","toys and kites"]
?stall=12&item=bangles&item=toys+and+kites&note=   [""]
3                                                  []
"item"
"note"
"phone"
```

`item` do pieces mein hai, isliye uski do values hain, aur doosri value ke `+` signs spaces hain. `note` khaali bheja gaya, jabki `phone` bheja hi nahi gaya.

## Samasya samjho

- Khaali value aur gayab name alag jawab hain: `[""]` aur `[]`.
- Ek name kai baar aa sakta hai; form ke ticked boxes yahi karte hain.
- `%26` aur `%3D` se hi kisi jawab ke andar khud `&` aur `=` aa sakte hain.

> **Note:** Is roop ka naam `application/x-www-form-urlencoded` hai. Browser ke network tools kholo, ek search bhejo, aur `?` ke baad ye dikhega. JavaScript mein `URLSearchParams` ise inhi rules se padhta hai.

## Hal tak pahuncho

### Example 1: chai ke stall ke jawab

`tea=2&&tea=R%26D` se pieces bante hain `tea=2`, ek khaali aur `tea=R%26D`. Khaali wala hat jaata hai. Name `tea` ko `2` milta hai, phir `R%26D` se `R&D` banta hai. `tea` ka jawab do values hain.

**Kyun ye example?** Ek chhoti line mein repeat name, khaali piece aur encoded separator teeno hain.

### Brute force

Har pooche gaye name ke liye poora text phir se padho. Sahi hai, par saari decoding 10 baar tak dohrati hai.

### Optimal

Pehle kaato, baad mein decode karo. Text kat chuka ho to decode hua `&` kuch bigaad nahi sakta. Decode karte waqt bytes ke numbers jama karo aur ant mein hi text banao, kyunki ek character ko teen ya chaar bytes lag sakte hain. Name se values ki list tak ek `Map` rakho.

## Code likho

Input padho, `valuesOf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L + q) hai aur extra space O(L) hai.

Aam galti: Seedha `decodeURIComponent` lagana. Wo `+` ko chhodta hai aur `5%` jaise text par error deta hai.

**Text packed ho tabhi kaato, phir har hisse ko ek baar decode karo.**
