## Samasya

**Racks ke counts ke sawaalon ka jawab do, jab groups har rack par bag jodte hain aur checks sab khali karte hain.**

```text
Input   Output
3 5     3
1 2     5
1 2
2
4 2
5
```

Rack 2 par pehle do single bags aur phir ek group bag aata hai, to 3. Room me 2 single bags aur 3 racks par ek ek group bag hai, to 5. Baad me police check aaye to sab khali ho jaayega.

## Samasya samjho

- Group wali line saare `m` racks ko ek saath badalti hai.
- Check single bags aur group bags dono hata deta hai.
- Room ka total 2^31 paar kar sakta hai, isliye 64 bits me rakho.

> **Note:** Har line ko rack dar rack karna sahi hai, par 2·10^10 steps tak lagta hai.

## Hal tak pahuncho

### Example 1: purane bags wala rack

2 racks lo. Rack 1 par bag rakho, phir check, phir group, phir rack 1 poochho. Check se check number 1 ho jaata hai. Rack 1 me abhi bhi stamp 0 ke saath 1 bag likha hai, jo purana hai, to 0 gina jaata hai. Group number 1 hai. Jawab 1 hai.

**Kyun ye example?** Purani value array me abhi bhi padi hai, aur sirf stamp batata hai ki use ignore karna hai.

### Brute force

`m` counts ka array rakho aur har group, check aur total ke liye us par loop chalao. 10^5 aisi lines me ye bahut slow hai.

### Optimal

`groups` rakho, yaani aakhri check ke baad har rack par aaye group bags, aur `singles`, tab ke single bags. Check `checks` me 1 jodta hai aur dono ko 0 karta hai. Har rack apna count aur likhte waqt ki `checks` value rakhta hai. Rack ka jawab uska apna count hai, agar stamp current ho, plus `groups`. Room ka total `singles + groups · m` hai.

## Code likho

Input padho, `cloakRoom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cloak-room-night-clearance-rac-run]]

Time complexity O(m + q) hai aur extra space O(m) hai.

Aam galti: check par ek counter reset karna aur doosra bhool jaana. Room ke har variable ki list bana lo.

**Sab reset karna ho to purana data dobara likhne ke bajaye uska matlab badlo.**
