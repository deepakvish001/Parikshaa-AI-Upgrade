## Samasya

**Har customer ke delivered items ki value jodo, sabse bada pehle.**

## Samasya samjho

Raasta `customers` se `orders` aur phir `order_items` tak hai. Har kadam ek join condition hai.

- `delivered_on IS NOT NULL` delivered orders chunta hai. `<> NULL` likhne par kuch nahi aata.
- Har line ka paisa `quantity * unit_price` hai.
- Naam repeat hote hain, to ek group ek `customer_id` hai.
- Inner joins un customers ko hata dete hain jinka koi delivered item nahi, aur task yahi chahta hai.

## Hal tak pahuncho

Ravi ke 2 delivered orders hain, 250 aur 270 ke. Joins ke baad uske har item ki 1 row hoti hai, aur `SUM` unhe jod kar 520 banata hai.

**Kyun ye example?** Ye dikhata hai ki joins har item par 1 row banate hain, har customer par nahi, isliye group karna padta hai.

**Pehle keys ke raaste join karo, phir us level par group karo jo answer maangta hai.**

> **Note:** Teesri table bas ek aur `JOIN ... ON` hai. Check karo ki har table query mein pehle se maujood kisi table se judi ho.

## Code likho

Reference 3 tables join karke group karta hai. Doosra tab pehle id se total nikaalta hai aur naam aakhir mein laata hai.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 par answer Ravi 520 aur phir Asha 500 hai. Asha ka 2000 wala undelivered order filter ho jaata hai.

> **Note:** Sirf naam chahiye ho tab bhi id se group karo. Neha naam ke 2 log phir bhi 2 customers hain.

**Time complexity:** joins primary key lookups use karte hain, aur `n` items ke liye grouping aur sorting `O(n log n)` leti hai.

**Common mistakes:** `name` se group karna, sirf `unit_price` ka sum lena, aur undelivered orders gin lena.
