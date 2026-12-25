## Samasya

**Har date ke liye breakfast, lunch aur snacks ka paid paisa columns mein dikhao, saath mein poore din ka total.**

## Samasya samjho

Har date ki ek output row, to `sale_date` par group karo. Har column us group ki kuch hi rows ginta hai.

> **Note:** `day_total` teen columns ka jod nahi hai, kyunki dinner ka paisa bhi ginna hai.

Kisi date par sab cancel ho, tab bhi wo date dikhni chahiye.

## Hal tak pahuncho

Ek date socho jisme 80 ka paid lunch aur 500 ka cancelled lunch hai. `SUM(CASE WHEN status = 'paid' AND slot = 'lunch' THEN amount END)` pehli row par 80 aur doosri par NULL dekhta hai, to 80 batata hai.

**Kyun ye example?** Ye dikhata hai ki status ka test `CASE` ke andar hona chahiye. `WHERE` mein rakhoge to rows pehle hi hat jayengi, aur poori cancelled date bhi gayab ho jayegi.

Jis slot mein koi matching row nahi, wahan `SUM` ko sirf NULL milte hain, to jawab NULL hota hai. `COALESCE(..., 0)` usse 0 banata hai.

> **Note:** `SUM` NULL amounts ko chhod deta hai, par aur kuch na ho to group ka jawab NULL hi hai.

## Code likho

Teen `CASE` columns slot check karte hain; `day_total` sirf status. Phir date se sort karo. Doosra tab `IIF` use karta hai aur har branch mein 0 deta hai, to koi sum NULL nahi ho sakta.

[[code-tabs]]

## Jaancho aur seekho

Sirf cancelled orders wala din, sirf dinner wala din, aur NULL amount wala din test karo.

**Time complexity:** `orders` ka ek scan aur date par sort, `O(n log n)`; `sale_date` par index rows pehle se order mein deta hai.

**Aam galtiyan:** status test `WHERE` mein, `COALESCE` bhool jana, aur sirf teen columns jodna.

**Jab row ko group mein ginna zaroori ho, condition aggregate ke andar rakho.**
