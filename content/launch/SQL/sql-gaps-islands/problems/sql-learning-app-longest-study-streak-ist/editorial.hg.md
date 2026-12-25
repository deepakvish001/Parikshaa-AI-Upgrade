## Samasya

**Har learner ke liye lagatar India dates ki sabse lambi streak nikalo jisme kam se kam 10 minute padhai ho.**

## Samasya samjho

Rows events hain, lekin streak dino se banti hai. Isliye pehle events ko dino me badlo: ghadi shift karo, group karo, aur tabhi 10 minute check karo.

> **Note:** 31 March ko 20:00 UTC India me 1 April ka 01:30 hai. Shift ke bina din aur mahina dono galat ho jaate hain.

## Hal tak pahuncho

Maano kisi learner ke study days 30 March, 31 March, 1 April aur 3 April hain. **Kyun ye example?** Ye mahine ke end ko paar karta hai aur isme ek din missing hai. Dino ko 1, 2, 3, 4 number do aur har date se uska number ghatao. Pehle teen ka jawab same aata hai, kyunki date aur number dono ek ek se badhte hain. 2 April missing hone se aakhri wale ka jawab alag aata hai. Yahi difference streak ka naam hai.

`julianday` use karo, mahine ka din nahi, jo wapas 1 par kood jaata hai aur asli streak tod deta hai.

## Code likho

Events ko learner aur India date se group karo aur `HAVING SUM(minutes) >= 10` lagao. Dino ko `ROW_NUMBER` se number do, difference se group karo, phir har learner ki ek streak rakho: length aur start date dono descending.

[[code-tabs]]

## Jaancho aur seekho

Ek din ke do 6 minute wale events (din ginta hai), NULL minutes wala event, aur do barabar streaks test karo. **Time complexity:** grouping aur window ke sorts, `N` events ke liye `O(N log N)`.
