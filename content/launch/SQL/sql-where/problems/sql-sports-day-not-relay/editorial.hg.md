## Samasya

**Har us entry ka student aur event dikhao jo relay ki nahi hai.**

Sample me Nitin (Long jump) aur Omar (100m) list me hain. Meera aur Priya sirf relay me hain, isliye wo nahi.

## Samasya samjho

Aksar ye kehna aasaan hota hai ki kya nahi chahiye. Yahan sirf `'Relay'` event hatana hai. Baaki har naam rehta hai, chahe aapne pehle na dekha ho, aur chahe wo milta julta dikhe, jaise Sack relay.

> **Note:** `<>` ka matlab "barabar nahi" hai. `!=` ka bhi yahi matlab hai. `NOT` sahi condition ko galat bana deta hai, isliye `NOT event = 'Relay'` bhi chalta hai.

## Hal tak pahuncho

Events 100m, Relay, Shot put aur Rope skipping socho.

**Kyun ye example?** Shot put alphabet me Relay ke baad aata hai, aur Rope skipping usi letter se shuru hota hai. Jo shortcut sample par theek lagta hai wo inme se ek kho deta hai.

## Code likho

Dono columns rakho aur ek `WHERE` condition jodo jo poore event naam ko `'Relay'` se compare kare.

[[code-tabs]]

## Jaancho aur seekho

Nitin ke liye `'Long jump' <> 'Relay'` sahi hai, to row rehti hai. Meera ke liye galat hai.

Agar har entry relay ki ho to result khali hai. Do baar likhi entry do rows hai, isliye `DISTINCT` mat lagao.

**Time complexity:** har row ek baar check hoti hai, `O(n)`.

**Aam galtiyan:** "barabar nahi" ki jagah `<` lagana, pehle letter se hatana, aur jis ek event ko hatana hai uske bajay jaane hue events ki list likhna. Kal naya event juda to aisi list use chhod degi.
