## Samasya

**Bash bina kisi doosre program ke ek path ko folder, title aur type mein kaise kaate?**

```text
Input                               Output
2                                   history|indus valley|pdf|Ravi Rao|12
history/indus_valley.pdf;Ravi Rao   -|atlas|txt|Meena|5
atlas.txt;Meena
```

`history/indus_valley.pdf` folder `history` se shuru hota hai. File name `indus_valley.pdf` hai, isliye type `pdf` hai aur `_` badalne ke baad title `indus valley` hai, 12 characters ka.

## Samasya samjho

- Title aur type ke niyam sirf file name dekhte hain, folders kabhi nahi.
- Author na ho to `$2` khaali string hoti hai, argument gayab nahi hota.

> **Note:** naam mein dot na ho to `${name##*.}` poora naam lauta deta hai, isliye pehle dot check karo.

## Hal tak pahuncho

### Example 1: galat jagah ka dot

`v1.5/maps_of_goa` lo. `${p##*/}` aage se `/` par khatam hone wala sabse lamba tukda hatata hai, bachta hai `maps_of_goa`. `${p%%/*}` pehle `/` se sab kuch hatata hai, bachta hai `v1.5`. Naam mein dot nahi, isliye type `none` hai aur title poora rehta hai; `${title//_/ }` use `maps of goa` banata hai, 11 characters. Author khaali hai, to `${2:-Unknown}` `Unknown` print karta hai.

**Kyun ye example?** ekmatra dot folder mein hai, jahan use ignore karna hai.

### Brute force

Har line par path ko `basename`, `cut` aur `sed` se guzaaro. Jawab sahi aata hai, par 2000 lines mein hazaaron programs shuru hote hain, aur program shuru karna chhoti string kaatne se bahut mehenga hai.

### Optimal

Parameter expansion string ko bash ke andar hi kaatta hai. `#` aage se sabse chhota match hatata hai aur `##` sabse lamba; `%` aur `%%` yahi peeche se karte hain. To `##*/` se naam lo, aur jab wo `*.*` se match kare tabhi `%.*` aur `##*.` se todo. Phir `//` se saare underscore badlo, default author ke liye `:-` aur length ke liye `${#title}`.

## Code likho

Input padho, `card` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * length) hai aur extra space O(1) hai.

Aam galti: title ke liye `%%.*` lagana, jo `notes.v2.txt` ko sirf `notes` bana deta hai.

**Ek nishaan sabse chhota match kaatta hai, do nishaan sabse lamba.**
