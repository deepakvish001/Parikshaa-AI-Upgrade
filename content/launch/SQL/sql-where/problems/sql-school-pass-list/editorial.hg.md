## Samasya

**33 ya usse zyada laane wale students ke naam aur marks dikhao.**

Sample me 71 wali Anu aur 48 wala Chirag pass hain. 20 wala Bala nahi. Roll number jawab ka hissa nahi hai.

## Samasya samjho

`WHERE` har row ko ek ek karke check karta hai, aur row tabhi rakhta hai jab condition sach ho.

> **Note:** "33 ya usse zyada" me 33 bhi aata hai. Ise `>=` likho. `>` ka matlab sirf usse zyada hai.

## Hal tak pahuncho

Marks 32, 33, 34 aur 100 try karo.

**Kyun ye example?** Ye pass mark ke dono taraf test karta hai. 32 fail, 33 aur 34 pass, aur 100 bhi pass, isliye koi upar ki limit nahi chahiye.

## Code likho

Do columns chuno aur ek condition lagao. Doosra tab yahi baat ulti taraf se kehta hai: 33 se kam nahi.

[[code-tabs]]

## Jaancho aur seekho

Koi 33 tak na pahunche to result khali hai. Same naam aur marks wale do students do rows hain, isliye `DISTINCT` mat lagao.

**Time complexity:** har row ek baar check hoti hai, `O(n)`.

Ab apni condition ek row ke liye zor se padho: "ye row rakho agar iske marks kam se kam 33 hain". Vaakya sawaal se mile to query sahi hai.

**Aam galtiyan:** `>=` ki jagah `>` likhna, bina maange upar ki limit lagana, aur sirf ek jaisi dikhne wali rows hata dena.
