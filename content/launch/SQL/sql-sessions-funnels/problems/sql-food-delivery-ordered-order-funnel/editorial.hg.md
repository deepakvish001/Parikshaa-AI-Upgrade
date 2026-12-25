## Samasya

**Har date aur restaurant ke liye woh users gino jo view, cart aur pay se time order me guzre.**

## Samasya samjho

Sirf teeno events hona kaafi nahi. Pehle view se pehle dala cart user ko aage nahi badhata, lekin view ke baad dala doosra cart badhata hai.

> **Note:** Pehle `view`, pehle `cart` aur pehle `pay` ko compare karna galat hai: ek jaldi wala cart baad wale sahi cart ko chhupa deta hai.

## Hal tak pahuncho

Maano user ke events hain cart 09:00, view 10:00, cart 10:05, pay 10:10. **Kyun ye example?** Pehla cart pehle view se pehle hai, phir bhi user ne funnel poora kiya. Isliye har step ko pichhle step par tikao: din ka sabse pehla view lo, phir **uske baad** ka sabse pehla cart, phir **us cart ke baad** koi pay dhundho. Har step par sabse pehla lena sahi hai, kyunki isse agle step ko sabse zyada jagah milti hai.

## Code likho

Views se har user, restaurant aur date ki ek row banao. Baad wale aur usi date ke carts ko `LEFT JOIN` karo, minimum rakho, phir pays ko bhi aise hi `LEFT JOIN` karo. `LEFT JOIN` beech me rukne wale viewers ko bachata hai, aur `COUNT(cart_at)` unka NULL chhod deta hai.

[[code-tabs]]

## Jaancho aur seekho

View se pehle wala cart, cart ke same second me pay, guest, baar baar tap aur midnight paar karne wala funnel test karo. **Time complexity:** grouping aur indexed joins, `N` events ke liye lagbhag `O(N log N)`.
