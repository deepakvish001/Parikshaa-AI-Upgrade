## Samasya

**Register shape wali har line ki shuruaat badlo, aur baaki sab bilkul waisa hi rehne do.**

```text
Input                            Output
Rao, Asha | 05-03-2025 | fever   Asha Rao | 2025-03-05 | fever
Ward B checked                   Ward B checked
```

Pehli line surname, comma, first name aur bars ke beech date se shuru hoti hai, to naam badalte hain aur date mein saal pehle aata hai. Doosri line ki aisi shuruaat nahi, to copy hoti hai.

## Samasya samjho

- Shape sirf line ki shuruaat mein check hoti hai.
- Doosre bar ke baad ka text kabhi nahi chhua jaata.
- Digits ki ginti fix hai: 2, 2 aur 4.

> **Note:** `sed -E` mein khaali `|` ka matlab "ya" hota hai, isliye asli bar `\|` likhte hain.

## Hal tak pahuncho

### Example 1: Register ki ek line

`Sen, Ravi | 14-08-2022 | ok` lo. Group 1 `Sen` hai, group 2 `Ravi`, aur groups 3, 4, 5 `14`, `08`, `2022` hain. Replacement pehle `\2 \1` likhta hai, phir `\5-\4-\3`, to milta hai `Ravi Sen | 2022-08-14 |`. ` ok` wala hissa match nahi hua, isliye waisa hi rehta hai.

**Kyun ye example?** Isse dikhta hai ki sirf match hua hissa badalta hai, baaki line saath chalti hai.

### Brute force

`while read` loop har line ko string tricks se kaat sakta hai, har tukda check karke dobara jod sakta hai. Code lamba hota hai aur shell mein dheema chalta hai.

### Optimal

Sahi line ki shuruaat ko ek pattern mein likho, `^` se anchor karke. Jo paanch tukde chahiye un par brackets lagao. Replacement mein unhe naye order mein, wahi spaces aur bars ke saath likho. Jo line match nahi karti wo jaisi hai waisi print hoti hai, `sed` by default yahi karta hai, to na doosra command chahiye na `if`.

## Code likho

Input padho, `rewrite_register` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: Naam ke liye ek rule aur date ke liye `g` flag wala doosra rule likhna. Doosra rule note ke andar ki dates bhi badal deta hai.

**Poori shape ek baar match karo, phir groups se order badlo.**
