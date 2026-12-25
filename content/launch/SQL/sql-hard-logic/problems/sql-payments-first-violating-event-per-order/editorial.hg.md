## Samasya

**Har order ke successful captures aur refunds ko time ke order mein dobara chalao aur pehla rule todne wala event batao.**

## Samasya samjho

Rules har event ke beete hue kal ki baat karte hain: capture hua tha ya nahi, kitna wapas ja chuka hai. Yeh running state hai.

- Paise ke hisaab se failed events aur `auth` hue hi nahi.
- Barabar time `event_id` se tay hota hai.
- NULL refund poora refund hai, to `SUM` ko use chhodna nahi chahiye.

> **Note:** Data ki khoj yeh batati hai ki **gadbad pehli baar kahan hui**. Toote order ki baad wali rows natije hain, wajah nahi.

## Hal tak pahuncho

**Kyun ye example?** Doosre sample ka order 602 apne doosre refund par limit paar karta hai, na pehle par na aakhri par. Totals bata sakte hain ki order kharab hai, par kis event ne kiya, yeh nahi.

Ek window har row par captures ginta hai aur captured amount yaad rakhta hai. Doosra window refunds jodta hai, NULL ke liye captured amount lekar. Iske liye alag step chahiye kyunki ek window usi `SELECT` mein doosre ko nahi padh sakta. Pehle violation se pehle zyada se zyada ek capture hota hai, isliye `MAX` wahi amount hai.

`CASE` violation ka naam deta hai, aur `ROW_NUMBER` har order ki pehli naam wali row rakhta hai.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Same second, theek captured amount ka refund aur ek paisa zyada, failed capture, NULL refund aur time ke ulte chalne wale ids jaancho.

**Time complexity:** `n` events ko order, time aur id se sort karna `O(n log n)` hai, aur phir har window ek pass leta hai. Doosra hal har refund ke liye pichhle refunds jodta hai, jo ek order ke andar quadratic hai.

Aam galtiyan: totals par group karna, failed rows rakhna, default `RANGE` frame aur `>` ki jagah `>=`.
