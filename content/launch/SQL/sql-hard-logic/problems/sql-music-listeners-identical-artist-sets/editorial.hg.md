## Samasya

**Listeners ke har us pair ko batao jinke ginne wale plays bilkul same artists cover karte hain.**

## Samasya samjho

Yeh set equality hai, relational division ka rishtedaar. Sets mein order aur repeat ka matlab nahi, isliye plays ko pehle har `(listener_id, artist_id)` ki ek row banana hoga.

- Chhote plays aur NULL artists sabse pehle hata diye jate hain.
- Jiske paas kuch nahi bachta woh list se gayab ho jata hai, jo sahi hai.

> **Note:** Repeat ko self-join se **pehle** hatao. Ek taraf teen plays aur dusri taraf chaar plays ek artist ke liye baarah rows bana dete hain.

## Hal tak pahuncho

**Kyun ye example?** Doosre sample mein ek repeat hai, ek listener set ka sirf hissa rakhta hai aur ek ke paas ek artist zyada hai. Har ek alag shortcut todta hai.

Do sets `A` aur `B` barabar hain jab `|A| = |B|` ho aur overlap bhi utna hi. `artist_id` par self-join har common artist ki ek row deta hai, to `COUNT(*)` overlap hai. Window har set ka size uski rows par lagata hai, aur `b.total = a.total` bekaar pairs ko join mein hi hata deta hai.

Doosra tareeka har set ko ek sorted text banata hai aur barabar texts join karta hai. SQLite mein `group_concat` ke andar ka order zabardasti tay karna padta hai, yahan window se.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Repeat, subset, barabar id sum wale do alag sets, theek 30000 ka play aur jinke paas kuch nahi bachta, sab jaancho.

**Time complexity:** `n` plays par list ko distinct banana `O(n log n)` hai. Join har pair ke har common artist ki ek row banata hai, `u` listeners aur `k` artists par zyada se zyada `O(u^2 * k)`, phir group karta hai. Signature wala tareeka ek baar sort karke barabar texts jodta hai, jo tab sasta hai jab popular artists lagbhag sabne sune hon.

Aam galtiyan: sirf ek taraf check karna, ginti ya sum compare karna, aur raw plays ginna.
