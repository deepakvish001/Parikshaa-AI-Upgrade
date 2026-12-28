## Samasya

**Naam ko aise likho ki wo link ka ek hissa ban sake: 66 characters waise rehte hain, baaki sab apne UTF-8 bytes ban jaate hain, `%XX` ke roop mein.**

```text
Input           Output
2               Tea%20%26%20Toast
"Tea & Toast"   %E2%82%B950_Thali
"₹50_Thali"
```

Har space `%20` banta hai aur `&` `%26`. Rupee sign ke bytes 226, 130, 185 hain, yaani `E2`, `82`, `B9`.

## Samasya samjho

- Ek character se `%XX` ke 1 se 4 group ban sakte hain.
- Naam ka `%` ek aam sign hai aur `%25` banta hai.

> **Note:** Kisi site par `&` wala naam search karo aur link copy karo: aksar `%26` dikhega. Query mein kuch sites space ko `+` likhti hain; wo alag rule hai, forms wala. Yahan wala rule RFC 3986, section 2 mein hai.

## Hal tak pahuncho

### Example 1: chai ki chhoti dukaan

`é!` lo. UTF-8 mein ye bytes 195, 169 aur 33 hain. 195 hai 12 · 16 + 3, yaani `C3`. 169 hai 10 · 16 + 9, yaani `A9`. 33 hai 2 · 16 + 1, yaani `21`. Inme se koi waisa nahi rehta, aur jawab `%C3%A9%21` hai.

**Kyun ye example?** Do characters se teen bytes bante hain, isliye characters ginne se galti hoti.

### Brute force

Har character ko 66 waise rehne walon ki list mein dhoondho. Har ek par 66 tak comparisons, 60,000 characters par lagbhag 4 million.

### Optimal

Text ko ek baar bytes mein badlo. Jo byte letter, digit ya `-._~` ka hai wo wahi character deta hai, baaki `%` aur do digits. Lambe characters ke saare bytes 128 ya usse zyada hote hain, isliye wo kabhi letter nahi samjhe jaate.

## Code likho

Input padho, `encodePart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B) for a name of B bytes hai aur extra space O(B) hai.

Aam galti: Sirf `encodeURIComponent` par bharosa karna. Wo `!`, `'`, `(`, `)` aur `*` ko waise hi chhod deta hai.

**Link bytes le jaata hai, isliye letters mein nahi, bytes mein socho.**
