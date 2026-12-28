## Samasya

**Har text ke liye batao ki kya wo 0 se 255 tak ke chaar numbers hain, dots se jude aur saade roop mein likhe hue.**

```text
Input            Output
4                yes
"192.168.1.20"   no
"10.0.0.999"     no
"172.16.5"       no
"router"
```

Sirf `192.168.1.20` har rule maanta hai. Baaki 255 ki limit todte hain, chaar ki ginti todte hain, ya unme number hi nahi hai.

## Samasya samjho

- Rules is baare mein hain ki text kaise likha hai, sirf numbers ki value ke baare mein nahi.
- Ek rule toota to jawab `no` hai.

> **Note:** Kai computers par command `ping 127.1` chalti hai, aur browser `http://127.1/` ko `http://127.0.0.1/` bana deta hai. Wo address likhne ke purane tareeke maante hain. RFC 3986, section 3.2.2, sirf saada roop maanta hai.

## Hal tak pahuncho

### Example 1: khurcha hua sticker

`10.20..3` lo. Dots par kaato: `10`, `20`, ek khaali tukda, `3`. Chaar tukde hain, isliye ginti sahi hai. `10` aur `20` mein sirf digits hain, extra zero nahi, aur wo kaafi chhote hain. Teesre tukde mein ek bhi digit nahi, isliye jawab `no` hai.

**Kyun ye example?** Akeli ginti theek lagti hai, aur galti sirf characters ki jaanch se milti hai.

### Brute force

Har tukde ko `0` se `255` tak ke 256 texts se milao. Ye sahi hai, par 20,000 texts par lagbhag 20 million comparisons lag sakte hain.

### Optimal

Dots par kaato aur chaar tukde maango. Har tukde mein teen cheezein isi kram mein dekho: sirf digits aur kam se kam ek; doosre digits ke aage `0` nahi; value zyada se zyada 255. Har character sirf kuch hi baar dekha jaata hai.

## Code likho

Input padho, `isPlainAddress` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) for a text of L characters hai aur extra space O(L) hai.

Aam galti: Tukde ko pehle hi number bana dena. Tab `1e2` 100 ban jaata hai, khaali tukda 0 ban jaata hai, aur ajeeb likhawat dikhti hi nahi.

**Text ki keemat poochhne se pehle dekho ki wo likha kaise hai.**
