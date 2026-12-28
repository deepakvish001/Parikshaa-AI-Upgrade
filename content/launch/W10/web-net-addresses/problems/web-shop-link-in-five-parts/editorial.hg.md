## Samasya

**Web address ko scheme, host, path, query aur fragment mein kaato, aur jo nahi hai uski jagah `-` likho.**

```text
Input                                             Output
2                                                 https sarees.example /silk/red size=free price
https://sarees.example/silk/red?size=free#price   http loom.example - - -
http://loom.example
```

`https` `://` se pehle hai, host pehle `/` tak chalta hai, query `size=free` `?` aur `#` ke beech hai, aur `price` `#` ke baad hai. Doosre link mein host ke baad kuch nahi hai.

## Samasya samjho

- `?` aur `#` print nahi hote, par path ka pehla `/` hota hai.
- Jis nishaan ke baad kuch na ho, wo khaali hissa deta hai, aur wo bhi `-` hai.

> **Note:** Kisi bhi page par browser ka console kholo aur `location.pathname`, `location.search` aur `location.hash` likho. Wahan aakhri do apna nishaan saath rakhte hain. Address ka roop RFC 3986, section 3 mein likha hai.

## Hal tak pahuncho

### Example 1: lambe ant wala link

`http://a.test/m?x=1/2#z?` lo. Pehla `#` fragment `z?` deta hai. Bacha `http://a.test/m?x=1/2`; uska pehla `?` query `x=1/2` deta hai. `http://a.test/m` mein `://` ke baad ka pehla `/` path `/m` aur host `a.test` deta hai.

**Kyun ye example?** Query mein `/` hai aur fragment mein `?`, aur dono kuch nahi kaatte.

### Brute force

Ek ek letter chalo aur yaad rakho ki kaunse hisse mein ho. Ye bhi utna hi tez hai, par har nishaan ko har hisse ke liye apna rule chahiye, aur ek na ek chhoot jaata hai.

### Optimal

Peeche se kaato. `#` apne se pehle ka sab khatam karta hai, isliye fragment pehle jaata hai. Bache hue mein pehla `?` query shuru karta hai. Ab sirf host aur path bache hain, aur pehla `/` unhe alag karta hai. Har kaat ek search hai, isliye 300 letters ke link mein kuch sau steps lagte hain.

## Code likho

Input padho, `fiveParts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) for a link of L letters hai aur extra space O(L) hai.

Aam galti: Poore link mein sabse pehle `?` dhoondhna. `#` ke baad wala `?` sirf fragment ka ek letter hai.

**Aakhri hissa pehle kaat do, phir uske andar ke nishaan tumhe bhatka nahi sakte.**
