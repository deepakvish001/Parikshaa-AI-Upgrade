## Samasya

**Coolies ko `k` gangs me baanto taaki har ek ke zyada se zyada `d // k` dost andar hon.**

```text
Input   Output
4 4 2   1 1 2 1
1 2
1 3
2 3
3 4
```

`1 1 2 1` me sirf coolie 3 gang 2 me hai. Har coolie niyam maanta hai, aur doosre jawab bhi accept hote hain.

## Samasya samjho

- `d` ek coolie ke doston ki ginti hai, aur har coolie ke liye alag hai.
- Gangs ka size barabar hona zaroori nahi.
- Koi bhi sahi bantwara accept hota hai.

> **Note:** `k` se kam dost hon to `d // k` 0 hai, to aise coolie ko aisi gang chahiye jisme uska koi dost na ho.

## Hal tak pahuncho

### Example 1: ek triangle aur do gangs

Teeno doston ko ek gang me rakho. Coolie 1 ke 2 dost andar hain aur 1 allowed hai, to wo gang 2 me jaata hai. Ab coolie 2 aur 3 ke 1 dost andar hain aur coolie 1 ka koi nahi. Andar wale jode 3 se 1 ho gaye.

**Kyun ye example?** Isse dikhta hai ki ek chaal baaki do ko bhi theek kar sakti hai.

### Brute force

Har coolie ke liye saare `k` choices try karo. Ye `k^n` bantware hain, jo sirf das coolies tak chalta hai.

### Optimal

Ek gang wale doston ke jode gino. Niyam todne wale coolie ke andar `d // k` se zyada dost hain. Uske `d` dost `k` gangs me bante hain, to kisi gang me `d // k` se zyada nahi. Use wahan bhejne se ginti kam se kam 1 ghatti hai. Wo sirf `m` baar ghat sakti hai, to process khatam hota hai, aur tabhi jab koi niyam nahi todta.

## Code likho

Input padho, `makeGangs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coolie-gangs-few-friends-insid-run]]

Time complexity O(n + m · D), D is the largest number of friends hai aur extra space O(n + m) hai.

Aam galti: har coolie ko ek hi baar best gang me rakhna. Baad me aaye dost ise bigaad dete hain.

**Agar har sudhaar ek number ghatata hai, to galtiyan theek karte karte sahi jawab milta hai.**
