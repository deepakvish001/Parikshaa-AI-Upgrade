Nashik ki branch intezaar karte parcels ko 4 number wali jagahon ki ek shelf par rakhti hai. Shelf ko `shelf.js` sambhalta hai, aur wo sahi hai. Uske tests sahi nahi hain: `shelf-test.js` chalao to wo red hai, jabki shelf me koi galti nahi. **`shelf-test.js` ko dobara likho** taaki wo har sahi `shelf.js` par green ho, aur inme se koi rule toote to red.

| Call | Kya karta hai |
|---|---|
| `putUp(slip)` | Parcel ko **sabse chhoti** khaali place par rakhta hai aur wo number deta hai, 1 se 4. Jo slip pehle se shelf par hai wo apni place par hi rehti hai: wahi number dobara milta hai aur doosri place nahi li jaati. Bhari shelf par nayi slip ko `null` milta hai |
| `whereIs(slip)` | Uski place ka number, ya `null` |
| `giveBack(slip)` | Place khaali karta hai aur uska number deta hai. Slip shelf par nahi hai to `null` |
| `freePlaces()` | Kitni places khaali hain |
| `clearShelf()` | Har place khaali karta hai, shelf bhari thi to chaaron ki chaaron (4) |

`PLACES` 4 hai. Slip ek text hai, jaise `"NSK-3001"`.

**Test shuru hote waqt shelf par kya rakha hai, iska koi waada nahi.** Kal ke parcels ho sakte hain, har subah alag, aur tumhare tests ke beech bhi log shelf use karte hain.

Saare tests green hon to `node shelf-test.js` exit code 0 se khatam hota hai. Checks tumhari file ko `shelf.js` ki doosri copies ke saath chalate hain: sahi copies, jinme se ek alag tarike se likhi hai, aur aisi copies jinme ek rule toota hai. `node:test` aur `node:assert/strict` use karo.

Jaise, jis shelf par kuch nahi rakha, us par `putUp("NSK-3001")` `1` deta hai aur `putUp("NSK-3002")` `2`.
