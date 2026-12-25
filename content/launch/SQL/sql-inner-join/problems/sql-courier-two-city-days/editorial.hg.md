## Samasya

**Rider aur din ke woh jode dhoondho jahan kam se kam 2 alag cities mein deliveries hui.**

## Samasya samjho

City attempt par nahi hai; woh `addresses` se aati hai. Naam `riders` se aata hai. Join ke baad har delivered darwaze ki ek row apni city ke saath milti hai. Phir hum group karte hain.

## Hal tak pahuncho

**Main idea: pehle join, phir rider aur din se group, phir alag cities gino.**

Ek chhota case: rider Thane mein 2 baar aur Mumbai mein 1 baar deliver karta hai. **Kyun ye example?** `COUNT(a.city)` 3 bolta hai, par cities sirf 2 hain. `COUNT(DISTINCT a.city)` 2 bolta hai, aur `COUNT(*)` 3 drops deta hai.

Group rider **aur** din ka hai. Monday ko Thane aur Tuesday ko Mumbai se kuch nahi milta.

> **Note:** `rider_id` se group karo, sirf naam se nahi. Ravi naam ke 2 riders alag rehne chahiye.

## Code likho

Sirf `'delivered'` rows `WHERE` mein rakho, kyunki woh grouping se pehle rows hataata hai. Cities ki ginti `HAVING` mein test karo, kyunki woh poore group ko dekhta hai. `date(attempted_at)` time kaat deta hai. Doosra tab pehle `DISTINCT` se city list banata hai aur use group karta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Ravi 1 August ko Thane aur Mumbai mein deliver karta hai, to uski ek row aati hai. Sana ka 1 drop hai, Kalyan mein, to woh bahar rehti hai.

**Time complexity:** `attempts` ka ek scan key lookups ke saath, phir sort se grouping, yaani `T` attempts par `O(T log T)`.

> **Note:** `WHERE` rows filter karta hai; `HAVING` groups filter karta hai.

**Common mistakes:** `DISTINCT` ke bina cities ginna, din ke bina group karna, aur yeh bhoolna ki failed visits nahi ginte.
