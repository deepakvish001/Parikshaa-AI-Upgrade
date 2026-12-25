## Samasya

**Aage zero wale marks kaise jodein aur sirf poore numbers se ek decimal wala average kaise dikhayein?**

```text
Input                  Output
2                      Asha Rao: total 200, average 66.6
075 080 045 Asha Rao   Kabir: total 27, average 9.0
008 010 009 Kabir      Class total: 227
```

Asha ke marks 75, 80 aur 45 hain, total 200 aur average 66.6. Kabir ka total 27 hai, average 9.0. Class total 227 hai.

## Samasya samjho

- Har mark teen characters ka hai, isliye zyaadatar `0` se shuru hote hain.
- Average ek digit ke baad kaata jaata hai, upar round kabhi nahi hota.

> **Note:** bash mein decimal numbers nahi hote, isliye point tumhe khud print karna hai.

## Hal tak pahuncho

### Example 1: das wala mark

Marks `010`, `021` aur `040` lo. `10#$a` likhne par ye 10, 21 aur 40 hain, to total `71` hua. Poora hissa `71 / 3` yaani `23` hai. Tenth hai `71 * 10 / 3 % 10`: `710 / 3` `236` hai, aur uska aakhri digit `6` hai. Average `23.6` print hota hai.

**Kyun ye example?** `10#` ke bina `010` chupchaap aath gina jaata.

### Brute force

Jodne se pehle loop se har mark ke zero hatao. Ye chalta hai, par extra code hai, aur `000` ke liye ek zero bachana yaad rakhna padta hai.

### Optimal

`$(( ))` mein aage ka `0` base eight ka matlab hai. Isliye `010` hai 8, aur `008` error hai, kyunki 8 base eight ka digit nahi hai. `10#$a` likhne ka matlab hai "ise base ten mein padho". Average ke liye `total / 3` poora hissa deta hai. Ek aur digit bachane ke liye divide se pehle das se guna karo, phir `% 10` use nikaal leta hai. Naam ko `read -r` ke aakhri variable mein padho, aur quotes mein print karo.

## Code likho

Input padho, `report_cards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: marks ko waise hi jod dena. Bina zero wale chhote tests pass ho jaate hain, par asli input par jod galat aata hai ya error aata hai.

**Text se aaye aage zero wale numbers ke pehle `10#` lagao.**
