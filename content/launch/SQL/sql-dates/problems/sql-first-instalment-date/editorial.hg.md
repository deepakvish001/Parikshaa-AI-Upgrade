## Samasya

**Har payout date ko agle mahine ke usi din par le jao, aur wahan wo din na ho to us mahine ke aakhri din par ruk jao.**

## Samasya samjho

Zyadatar dates aasaan hain: 12 April se 12 May. Dikkat mahine ke ant par hai, kyunki mahino me 28, 29, 30 ya 31 din hote hain.

- 31 March se 30 April aana chahiye.
- 29, 30 aur 31 January February ka ant dete hain, jo saal par depend karta hai.
- December agle saal ke January me chala jaata hai.

> **Note:** SQLite clamp nahi karta. `date('2027-01-31', '+1 month')` "31 February" banata hai aur extra din aage le jaakar `'2027-03-03'` deta hai.

**Kyun ye example?** Chhote mahine se pehle 31 tareekh ka payout hi aisi row hai jo sahi query aur bharose wali query ko alag karti hai.

## Hal tak pahuncho

Fixed offset fail hote hain: 30 din ek mahina nahi hai. Din ko 28 par rokna 30 April jaisi sahi dates ko bhi hila deta hai.

Dekho `'+1 month'` kya deta hai. Jab din maujood ho, wo bilkul sahi hai. Jab na ho, result uske baad wale mahine me girta hai. Chahiye wale mahine ka ant us galat result se pehle hai, aur kisi sahi result se pehle kabhi nahi. To jawab hamesha **dono me se chhota** hai.

Agle mahine ka ant steps me banta hai: is mahine ki shuruaat par jao, do mahine jodo, ek din peeche aao. Leap year calendar khud sambhalta hai, tumhe koi rule nahi likhna.

Doosra tareeka: mahina jodo, aur din number badal gaya to overflow hua hai.

## Code likho

Do arguments ke saath `MIN` aggregate nahi hai; wo usi row me chhoti value deta hai. ISO text date ke order me compare hota hai.

[[code-tabs]]

## Jaancho aur seekho

January 2027, January 2028 aur December test karo.

**Time complexity:** `N` loans ka ek scan aur sort, `O(N log N)`.

**Takeaway:** jab tak 31 tareekh try na karo, month ke hisaab par bharosa mat karo.
