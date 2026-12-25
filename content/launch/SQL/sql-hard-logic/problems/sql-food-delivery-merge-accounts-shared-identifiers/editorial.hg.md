## Samasya

**Jo accounts phone, device ya card share karte hain, seedhe ya chain ke through, unhe ek group mein rakho aur har account par uske group ka label lagao.**

## Samasya samjho

Accounts ek graph ke points hain aur shared identifier do points ke beech ki line. Identity ek **connected component** hai.

- Link ke liye same `kind` **aur** same `value` chahiye.
- NULL kuch nahi jodta; `=` yeh khud hi sambhal leta hai.
- Bina identifier wala account apni alag identity hai.

> **Note:** Links ring bana sakte hain, isliye walk ko pehle dekha hua pair pehchanna aana chahiye.

## Hal tak pahuncho

**Kyun ye example?** Doosre sample mein accounts 4 aur 7 kuch share nahi karte, phir bhi dono account 9 se jude hain. Ek self-join 4-9 aur 9-7 nikal leta hai par 7 ko 4 ke neeche kabhi nahi rakhta.

Do ya teen baar join karne se samasya bas aage khisakti hai: lambi chain phir bhi tootegi. Loop chahiye, jo SQL mein recursive CTE hai.

Har account se ek walk shuru karo. `UNION` pehle se maujood `(start_id, account_id)` pair ko hata deta hai, isliye ring khatam ho jati hai aur kuch do baar nahi ginta. Links dono taraf chalte hain, to jo accounts `X` tak pahunchte hain wahi uske group ke members hain: sabse chhota identity hai aur unki ginti size.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Ring, NULL value, do kinds mein ek hi value, repeat rows aur aisi chain jaancho jiske ids pehle ghatte aur phir badhte hain.

**Time complexity:** `m` identifier rows aur `P` matching pairs ke liye `links` banana `(kind, value)` index ke saath `O(m log m + P)` hai. Closure mein (group size)^2 ke jod jitne pairs hote hain, aur aakhri grouping unhe sort karti hai. Chhote groups mein yeh tez hai; ek bahut bada group ise quadratic bana deta hai, tab minimum label phailane wala loop behtar tool hai.

Aam galtiyan: sirf seedhe links par ruk jana, sirf value match karna, aur sirf bade ids ki taraf chalna.
