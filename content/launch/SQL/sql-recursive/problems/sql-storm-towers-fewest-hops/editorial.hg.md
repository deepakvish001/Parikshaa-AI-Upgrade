## Samasya

**Har tower ke liye kisi bhi gateway tak sabse kam kaam karne wale links nikalo, aur cut-off towers ko bhi list mein rakho.**

## Samasya samjho

Naksha ek graph hai, tree nahi. Links dono taraf chalte hain, loops aam baat hain, aur sirf `'up'` wale links gine jaate hain.

> **Note:** Graph par chalte waqt zor se bolo ki walk rukegi kyun. 2, 3, 4, 2 jaisa loop hamesha nayi rows deta rahega agar koi hadd na ho.

## Hal tak pahuncho

**Kyun ye example?** Pehle sample mein ek loop, ek toota link aur uske peechhe ek tower hai, to sabse chhota raasta aur cut-off tower dono dikh jaate hain.

Pehle har link ko dono taraf ka banao: do `SELECT` ko `UNION` se jodo. Phir **saare gateways se ek saath** hops 0 par shuru karo aur har edge par 1 jodo. Ek tower kai raaston se mil sakta hai, isliye `MIN(hops)` lo.

Rukta kaise hai? Sabse chhota raasta kisi tower par do baar nahi jaata, to usmein links towers ki ginti se kam hote hain. `hops` ko tower count se baandho, aur `UNION` lagao taaki same (tower, hops) jodi ek hi baar rahe.

Visited towers ki string bhi loop rokti hai, par woh har simple path banati hai, jo ghane network mein phat jaata hai.

## Code likho

Aakhri `LEFT JOIN` `towers` se shuru hota hai, isliye cut-off towers NULL hops ke saath bache rehte hain. `ORDER BY b.hops IS NULL` unhe neeche rakhta hai.

[[code-tabs]]

Doosra tab har tower se bahar ki taraf chalta hai aur phir gateway dhoondhta hai: sahi hai, par kaam bahut zyada.

## Jaancho aur seekho

Bina gateway wala naksha, lambi chain, ulta likha link, NULL status aur do gateways, sab check karo.

**Time complexity:** `V` towers aur `E` links ho to walk zyada se zyada `V * V` jodiyan rakhti hai aur har ek par edges dekhti hai, yaani `O(V * E)`; grouping uske saamne chhoti hai.

**Graph mein edges ki disha aur rukne ka niyam, dono tumhari zimmedari hain.**
