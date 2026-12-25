## Samasya

**Wo volunteer jodiyan gino jo village aur language dono me alag hain.**

```text
Input       Output
5           4
1 1 2 2 3
5 6 5 6 5
```

Paanch volunteers se 10 jodiyan banti hain. 2 jodiyon ka village same hai aur 4 ki language same hai, aur kisi ka dono same nahi. To 10 - 2 - 4 = 4.

## Samasya samjho

- `village[i]` aur `lang[i]` ek hi volunteer ke baare me hain.
- Jodi tab kharab hai jab dono me se kam se kam ek cheez barabar ho.
- Jodi ke andar order matter nahi karta.

> **Note:** Village number 3 aur language number 3 ka aapas me koi rishta nahi.

## Hal tak pahuncho

### Example 1: do twins aur ek bahar wala

Villages 1, 1, 2 aur languages 7, 7, 8 lo. 3 jodiyan hain. Ek jodi ka village same hai, ek ki language same hai, aur wo wahi jodi hai. 3 - 1 - 1 + 1 = 2.

**Kyun ye example?** Twins do subtraction me do baar ghat jaate hain. Isse dikhta hai ki unhe ek baar wapas kyun jodna padta hai.

### Brute force

Saari jodiyan check karo. 100000 volunteers par ye karib 5 billion checks hain, bahut slow.

### Optimal

Kharab jodiyan ginna aasaan hai, kyunki kharab matlab ek hi group ke andar. Kharab hain ek village wali, plus ek language wali, minus dono wali, jo do baar gini gayi. Volunteers par chalo. Volunteer number `i` se pehle `i` log hain. Same village aur same language wale ghatao, dono wale wapas jodo, phir is volunteer ko teeno maps me likho.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camp-pairs-new-village-new-lan-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono me barabar jodiyan wapas jodna bhool jaana, ya total ko 32 bits me rakhna.

**Jab "sab me alag" ginna mushkil ho, to "kisi me barabar" gino aur ghata do.**
