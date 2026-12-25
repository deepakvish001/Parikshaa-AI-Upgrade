## Samasya

**Gol rack ki bina padosi shelves wale parcels se `c` tak ka sabse bada total batao.**

```text
Input     Output
4 12      10
9 6 1 8
```

4 ke circle par sirf do jodiyan allowed hain. 14 wazan wali jodi bahut bhaari hai, to jawab 10 hai.

## Samasya samjho

- Rack circle hai, isliye shelf `n` aur shelf `1` dono saath nahi le sakte.
- Wazan bahut bade hain, to wazan se index wali table nahi ban sakti.
- Kuch na lena bhi allowed hai, isliye jawab kabhi negative nahi hota.

> **Note:** Padosi wala rule valid sets ko `2^n` se bahut kam kar deta hai, par 48 shelves me phir bhi karib das billion sets hain.

## Hal tak pahuncho

### Example 1: paanch ka circle

Wazan 8, 3, 2, 7, 5 aur `c = 14` lo. Shelves 1 aur 4 ka 15 bahut bhaari hai. Shelves 2 aur 4 se 10, 3 aur 5 se 7, 1 aur 3 se 10, aur 2 aur 5 se 8 milta hai. Shelves 1 aur 5 padosi hain, to unka 13 allowed nahi. Jawab 10 hai.

**Kyun ye example?** Isse wrap-around wali jodi dikhti hai, jo sabse aasani se bhooli jaati hai.

### Brute force

Shelf dar shelf har valid set try karo. 48 shelves me ye karib das billion sets hain.

### Optimal

Circle ko lagbhag 24 shelves ke do hisson me kaato. Ek hisse me sirf karib 121 hazaar valid sets hain. Hisse do jagah judte hain: beech ka cut aur shelf `n` aur `1` ka jod. To har set ke liye yaad rakho ki pehli aur aakhri shelf li gayi hai ya nahi, isse chaar groups bante hain. Left group aur right group tabhi jodo jab koi touching pair dono taken na ho. Har group sorted rakho aur two pointers se `c` tak ka sabse bada sum nikaalo.

## Code likho

Input padho, `bestLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-rack-no-neighbour-load-run]]

Time complexity O(F(n/2) · n), F grows like 1.618^m hai aur extra space O(F(n/2)) hai.

Aam galti: Hisse jahan do jagah milte hain, unme se sirf ek ko sambhalna.

**Split karte waqt cut paar karne wala har rule likho aur utni hi jaankari rakho jitni use check karne ko chahiye.**
