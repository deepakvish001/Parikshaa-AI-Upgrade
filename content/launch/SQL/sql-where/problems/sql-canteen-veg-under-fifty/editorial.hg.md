## Samasya

**50 rupaye se kam wale vegetarian items dikhao.**

Sample me Poha aur Tea sahi baithte hain. Thali veg hai par 90 ki hai. Chicken Puff 30 ka hai par veg nahi.

## Samasya samjho

Do test hain, aur row ko dono pass karne hain.

> **Note:** `AND` row tabhi rakhta hai jab dono taraf sach ho. `OR` kisi ek ke sach hone par rakh leta hai, jisse Thali aur Chicken Puff bhi andar aa jaate.

## Hal tak pahuncho

40 ka egg roll aur theek 50 ka veg dosa socho.

**Kyun ye example?** Dono kareeb lagte hain, aur dono bahar rehne chahiye. Egg `'veg'` nahi hai, isliye seedha `'veg'` maango, "non-veg ke alawa sab" nahi. Aur 50, 50 se kam nahi hai.

## Code likho

Dono conditions `WHERE` me likho, beech me `AND`. Text values single quotes me aati hain. Doosra tab tests ka order badalta hai, jisse kuch nahi badalta.

[[code-tabs]]

## Jaancho aur seekho

Kuch match na ho to result khali hai. Ek hi item do counters par ho to do rows aati hain.

**Time complexity:** har row ek baar check hoti hai, `O(n)`.

Condition ek row ke liye zor se padho: "ye veg hai, aur 50 se kam ki hai". Dono hisse sach hone chahiye.

**Aam galtiyan:** `AND` ki jagah `OR`, `<` ki jagah `<=`, aur egg ko veg ginna.
