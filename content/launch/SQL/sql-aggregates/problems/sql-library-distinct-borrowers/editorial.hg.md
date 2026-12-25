## Samasya

**February 2028 me di gayi kitabein aur unhe lene wale alag members gino.**

Sample me chaar loans February ke hain. Ravi do baar aata hai, isliye sirf 3 members ne kitab li.

## Samasya samjho

Dono number alag cheezein ginte hain. Ek loans ginta hai, doosra log.

> **Note:** `COUNT(DISTINCT col)` har alag value ek baar ginta hai aur NULL kabhi nahi ginta.

Member ki pehchaan `member_id` se hoti hai, naam se nahi, kyunki do logon ka naam same ho sakta hai. Guests ki id nahi hoti: unki kitabein loans me ginti hain, par wo yahan borrowers nahi hain. 2028 leap year hai, isliye February 29 tareekh ko khatm hota hai.

## Hal tak pahuncho

Ye member ids lo: 7, 7, 9 aur NULL.

**Kyun ye example?** Isme ek repeat aur ek guest hai. Loans 4 hain aur members 2.

`COUNT(*)` 4 deta hai. `COUNT(member_id)` 3 dega, kyunki wo repeat bhi ginta hai. `COUNT(DISTINCT member_id)` 2 deta hai. Guest ke liye kuch khaas nahi karna. NULL ko 0 banane se ek nakli member paida ho jaata hai.

## Code likho

Tareekh `WHERE` me filter karo, phir ek hi `SELECT` me dono counts lo. Doosra tab pehle alag ids ki list banata hai aur use ginta hai. Wo mahine ko "1 March se pehle" likhta hai, jo har saal chalta hai.

[[code-tabs]]

## Jaancho aur seekho

31 January, 29 February aur 1 March wale loans check karo. Khali mahina 0 aur 0 deta hai.

**Time complexity:** `n` rows ka ek scan; duplicates hatane ke liye sorting ya temporary index lagta hai, `O(n log n)`.

**Aam galtiyan:** naam ginna; 28 February par ruk jaana; guests ko ek member ginna.

**Ginne se pehle tay karo ki ek "cheez" kya hai.**
