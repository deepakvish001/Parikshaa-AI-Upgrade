## Samasya

**Har khel chuke player ke liye pehli match date aur us din poore hue saalon wali age do.** Sabse chhote debutant pehle aate hain.

## Samasya samjho

Do steps hain: har player ki ek debut date nikalo, phir do dates se age banao.

- Age birthday par badalti hai, 1 January par nahi.
- Khaali date of birth se age NULL aati hai, aur wo aakhir me sort hoti hai.
- Jo kabhi nahi khele wo bahar rehte hain, jo inner join kar deta hai.

> **Note:** `player_id` par group karo. Asli zindagi me naam repeat hote hain, aur naam key nahi hota.

**Kyun ye example?** Birthday se ek din pehle ka debut aur birthday wale din ka debut sirf ek din alag hain, phir bhi rule ko dono alag maanne padte hain.

## Hal tak pahuncho

Har player ka `MIN(match_date)` debut deta hai.

Age ke liye do saalon ko ghatana lagbhag sahi hai. Jab birthday abhi aana baaki ho to ye ek saal zyada ginta hai. Isliye sirf month aur day compare karo: debut ka `'%m-%d'` text janm wale se chhota ho to 1 ghatao. SQLite me comparison khud 0 ya 1 hota hai.

Dinon ko 365.25 se divide karna saaf lagta hai, par leap days kisi ki zindagi me barabar nahi bante, to birthday 18.998 saal aa sakta hai.

Leap day wale rule ke liye extra code nahi chahiye. `'02-28'` `'02-29'` se chhota hai, aur `'03-01'` nahi.

Doosra tab har date ko 20260314 jaise number me likhta hai. Antar ko 10000 se integer division karo, wahi age hai.

## Code likho

Ek `debut` block, `players` se join, aur teen sort keys. NULL by default pehle aata hai, to age se pehle `debut_age IS NULL` par sort karo.

[[code-tabs]]

## Jaancho aur seekho

Aaj aur kal wale birthday, 29 February ka janm, aur ek naam wale players try karo.

**Time complexity:** `M` appearances ko group karna aur `P` players ko sort karna `O(M log M + P log P)` hai.

**Takeaway:** calendar ke hisse compare karo; dinon ko divide mat karo.
