## Samasya

**Har listener ka ek hi artist ka sabse lamba lagataar daur dhoondo, saari ties ke saath.**

## Samasya samjho

"Lagataar" ek listener ki ordered history ki padosi rows ki baat hai, dates ki nahi. Order hai `played_at`, phir `play_id`.

> **Note:** Naam sirf label hai, pehchaan id hai. Same naam wale do artists kabhi ek streak mein nahi milne chahiye.

## Hal tak pahuncho

History `A A ? A A` lo, jahan `?` unknown upload hai. **Kyun ye example?** Agar unknown play pehle hata doge to 2 ki do streaks ki jagah 4 ki ek jhoothi streak milegi.

Har play ko ek position do, aur ek doosri position jo sirf usi artist ke plays mein gini jaye. Jab tak ek artist bajta hai, dono 1 se badhte hain, isliye antar fix rehta hai. Koi aur play beech mein aaye to sirf pehli badhti hai, aur antar badal jata hai. Isliye `(listener, artist, difference)` streak ka naam hai.

Doosra faisla ties hai: `RANK` saari sabse lambi streaks rakhta hai, jabki `ROW_NUMBER` chupchap ek hi rakhega.

## Code likho

`ordered` plays ko number deta hai, `streaks` group karta hai, `ranked` winners chunta hai, aur position par joins pehli aur aakhri id laate hain. Doosra tab `LAG` se badlav dhoondta hai; `IS NOT` NULL ko safely compare karta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Meher aakhir mein The Autos naam ke ek band ka track sunti hai aur phir doosre ka. Yeh 1 ki do streaks hain, 2 ki ek nahi.

**Time complexity:** do window sorts, `N` plays ke liye `O(N log N)`.

**Aam galtiyan:** NULL ko jaldi filter karna, naam par group karna, ties chhodna, aur id se order karna.
