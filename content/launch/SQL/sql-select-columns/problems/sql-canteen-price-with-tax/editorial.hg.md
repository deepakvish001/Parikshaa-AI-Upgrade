## Samasya

**Har dish ko 5 percent tax jodne ke baad wale daam ke saath dikhao.**

Pehle sample me `Thali` 100 ki hai, to board par 105 aata hai.

## Samasya samjho

Naya daam kahin stored nahi hai. Query ko har row ke liye use nikalna hai aur column ka naam `price_with_tax` rakhna hai. Saare daam 20 ke multiple hain, isliye 5 percent hamesha poore rupees hote hain.

> **Note:** SQLite me poore number ko poore number se divide karo to answer poora hi rehta hai: `40 / 100` hota hai 0, 0.4 nahi.

## Hal tak pahuncho

Column ke naam ke saath tum hisaab likh sakte ho, aur SQL use har row par ek baar karta hai. Pehle tax nikalo, phir use purane daam me jodo. Tax ke liye pehle 5 se multiply karo aur 100 se divide sabse aakhir me.

**Kyun ye example?** 40 wala `Samosa` lo. `40 * 5 / 100` deta hai 2, to daam hua 42. `40 / 100 * 5` likhoge to 0 milega, yaani tax gayab. Theek 100 wala daam yeh galti chhupa deta.

## Code likho

`name` select karo, phir `price + price * 5 / 100 AS price_with_tax`. `AS` naye column ko naam deta hai. Doosra tab yahi kaam ek factor se karta hai, `price * 105 / 100`.

[[code-tabs]]

## Jaancho aur seekho

Muft item try karo: 0 ka 0 rehta hai. Do baar likhi dish try karo: dono rows aati hain.

**Time complexity:** `menu` ka ek scan aur har row par thoda hisaab, `O(n)`. Na sorting, na index.

**Yaad rakho:** pehle multiply, aakhir me divide, aur har nikale hue column ko naam do.
