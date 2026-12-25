## Samasya

**Swipe log ko do tables se jodo, har hostel ka total nikalo aur sabse bade total se print karo.**

```text
Input       Output
2 3 5       ganga 2 3 170
lunch 60    kaveri 1 1 50
dinner 50   rejected 1
11 ganga
12 kaveri
13 ganga
11 lunch
12 dinner
11 dinner
13 lunch
14 lunch
```

Ganga ke do students teen baar swipe karke 170 banate hain. Unknown roll hi reject hua swipe hai.

## Samasya samjho

- Swipe ka match dono tables mein chahiye.
- Eaters alag rolls hain; meals swipes hain.
- Amount number ki tarah compare hota hai.

> **Note:** Is awk mein `asort` nahi hai, isliye order `sort` command ko dete hain.

## Hal tak pahuncho

### Example 1: Ek bhookha student

Tapti ka roll 5 do baar tea leta hai, rate 10. Pehla swipe roll 5 ko mark karke eaters 1 karta hai. Doosre ko mark mil jaata hai, to eaters 1 hi rehta hai jabki meals 2 aur amount 20. Line `tapti 1 2 20` hai.

**Kyun ye example?** Logon ki ginti aur khanon ki ginti alag dikhti hai.

### Brute force

Har swipe par dono tables mein `grep` chalane se hazaron processes bante hain aur time khatam ho jaata hai.

### Optimal

Rates aur register ko do arrays mein padho, files ko `FILENAME` se pehchano, jo khaali file par bhi sahi rehta hai. Har swipe par dono keys `in` se check karo. Roll ek hi baar gino, meal aur rate hostel mein jodo. Lines ko `sort` mein bhejo jahan amount numeric aur ulta ho, naam doosri key ho, aur pipe `close` karo taaki rejected line aakhir mein aaye.

## Code likho

Input padho, `hostels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + s + e) hai aur extra space O(m + s) hai.

Aam galti: `sort -nr -k4` likhne se tie ka order bhi ulta ho jaata hai; `r` sirf amount key ko do.

**Join arrays karte hain, order `sort` karta hai, aur `close` dono ko alag rakhta hai.**
