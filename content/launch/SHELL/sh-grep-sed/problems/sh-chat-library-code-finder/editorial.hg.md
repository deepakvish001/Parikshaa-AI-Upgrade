## Samasya

**Chat ke kaunse poore words do capitals aur teen digits ki shape ke hain?**

```text
Input                           Output
I took AB123 yesterday          AB123
please return CD456 and EF789   CD456
no code here                    EF789
```

`AB123` pehli line par hai aur `CD456`, `EF789` doosri par; teesri mein kuch nahi, isliye teen lines print hoti hain.

## Samasya samjho

- Shape fixed hai: do capital letters, phir teen digits, bas.
- Codes padhne ke order mein aate hain aur repeats rehte hain.
- Lambe word ke andar wala code nahi gina jaata.

> **Note:** Aam taur par `grep` poori line print karta hai. `-o` ke saath sirf match hua text aata hai, har match ek line par, chahe ek line mein kai hon.

## Hal tak pahuncho

### Example 1: Ek mila-jula message

`give MK220 and MK2201, ask PMK220` lo. Pehle `MK220` ke dono taraf space hai, to print hota hai. `MK2201` waise hi shuru hota hai par uske baad digit `1` hai, to reject. `PMK220` mein `MK220` hai, par usse pehle letter `P` hai, to ye bhi reject. Sirf ek code nikalta hai.

**Kyun ye example?** Isse dikhta hai ki sirf shape kaafi nahi, borders bhi zaroori hain.

### Brute force

Bash script har line ko words mein todkar commas aur brackets hata sakta hai aur har word check kar sakta hai. Punctuation ke rules ise lamba aur naazuk bana dete hain.

### Optimal

Shape ko regular expression mein likho. `[A-Z]` ek class hai jo ek capital letter match karti hai aur `{2}` theek do maangta hai. `[0-9]{3}` teen digits maangta hai. `-E` extended syntax chalu karta hai, to braces ko backslash nahi chahiye. `-o` sirf match print karta hai aur `-w` chahta hai ki aas paas letter, digit ya `_` na ho.

## Code likho

Input padho, `find_codes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(1) hai.

Aam galti: `-w` ke bina pattern aaram se `MK2201` mein se `MK220` kaat leta hai. Exact ginti ki jagah `+` lagane se `ABC1` bhi maan liya jaata hai. `sort -u` mein bhejne se order aur repeats kho jaate hain.

**Exact shape batao, sirf match print karo, aur poore word rakho.**
