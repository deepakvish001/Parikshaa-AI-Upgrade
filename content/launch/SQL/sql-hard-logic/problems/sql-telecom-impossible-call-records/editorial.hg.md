## Samasya

**Har woh call record label karo jo ho hi nahi sakta tha, har wajah ki ek row.**

## Samasya samjho

Chaar alag checks ka output shape ek hai, to chaar chhoti queries banao aur `UNION ALL` se jodo. Ek record ek se zyada baar aa sakta hai, jaise gayab tower aur ulti chalti ghadi dono.

> **Note:** Sirf `overlap` ko baaki records ka sahi hona chahiye. Timeline banane se pehle copies aur negative durations hatao.

## Hal tak pahuncho

**Kyun ye example?** Call 5 aur 6 do bilkul same 0 second ki missed calls hain, to duplicate bina overlap ke dikhta hai aur dono baatein alag rehti hain.

Overlap ke liye pichhli call se compare karna kaafi lagta hai. Socho 9:00 se 11:00 ki ek call, phir 9:10 aur 9:30 par chhoti calls. 9:30 wali 9:10 wali ko nahi chhooti, phir bhi SIM busy tha. Matter karta hai saari pehle calls mein sabse der wala end.

Towers ke liye `NOT IN` chupchaap NULL gira deta hai. `NOT EXISTS` use list se bahar maanta hai.

## Code likho

`copies` same records ko number deta hai; `timeline` `busy_until` saath rakhta hai. Union ki har branch inmein se ek ya `calls` padhti hai.

[[code-tabs]]

`started_at, call_id` ka order ek hi second mein shuru hui calls ka faisla karta hai.

## Jaancho aur seekho

Back-to-back calls, teen ko dhakne wali lambi call, same start time, NULL towers, aur ek record ki teen copies try karo.

**Time complexity:** `n` rows ke kuch sorts, `O(n log n)`, jabki self join SIM par `O(k²)` jode banata hai.

**"Kya abhi busy tha" ke liye sabse door ka end yaad rakho, aakhri wala nahi.**
