## Samasya

Repeat taps hatao, jahan "repeat" aakhri rakhe gaye charge se naapa jaata hai.

## Samasya samjho

Rule faislon ki ek chain hai. 0, 90, 180, 270 wale case mein har charge apne pichle ke paas hai, phir bhi 2 rakhe jaate hain. Isliye padosiyon ka koi ek comparison jawab nahi de sakta.

**Kyun ye example?** Ye dikhata hai ki match mein card, merchant aur amount teeno shaamil hain.

> **Note:** NULL card kisi se match nahi hota. Aise har charge ka apna alag group banao.

## Hal tak pahuncho

Pehle groups banao aur unke charges ko time, phir id se number do. Teeno columns par `DENSE_RANK()` group number deta hai; ek extra `CASE` term NULL cards ko alag karta hai.

Phir har group par recursive CTE se chalo. Wo aakhri kept charge ka id aur time saath rakhta hai. Agli row ke liye: 120 seconds ke andar ho to wahi le leti hai; usse baad ho to khud naya kept charge ban jaati hai. Aakhir mein same id wali rows ek asli charge aur uske repeats hain.

Recursion khatam hoti hai kyunki har step par row number badhta hai.

## Code likho

Pehla tab har row par chalta hai. Doosra ek kept charge se seedha agle par kudta hai aur counts row numbers se nikalta hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: theek 120 aur 121 seconds, lambi chain, ek second mein 2 charges, NULL cards aur midnight ke aar paar ka pair.

**Time complexity:** `N` charges ka sort `O(N log N)` hai; join indexed ho to walk har charge par ek baar jaata hai.

> **Note:** Pehle charge se gini gayi fixed windows milti julti lagti hain par pehle gap ke baad rule se hat jaati hain.
