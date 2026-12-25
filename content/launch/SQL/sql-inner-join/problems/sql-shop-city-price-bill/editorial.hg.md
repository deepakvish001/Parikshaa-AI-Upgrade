## Samasya

**Har order ka bill uski apni city ke prices se banao, sirf un lines ko ginte hue jinka wahan price hai.**

## Samasya samjho

`city_prices` ki ek row `product_id` aur `city` se pehchaani jaati hai. Par order line mein city nahi hoti: woh order par hai.

- Pehle `orders` ko `order_items` se join karo, taaki har line ko apni city pata ho.
- Phir price ko dono columns par match karo.
- NULL city kisi ke barabar nahi hoti, to woh orders nikal jaate hain.
- 0 bhi ek price hai, isliye aisi line ginti hai.

## Hal tak pahuncho

Order 2 Delhi jaata hai aur usme products 10 aur 30 hain. Delhi wali rows 120 aur 25 deti hain, to bill 120 + 4 × 25 = 220 hai.

**Kyun ye example?** Product 10 ka Pune price 100 bhi hai. Sirf product par match karte to dono rows aa jaati.

**Composite key ke 2 hisse 2 alag tables se aa sakte hain.**

> **Note:** Join apne se pehle likhi kisi bhi table ko use kar sakta hai, isliye `cp` `o` aur `i` dono ke columns le sakta hai.

## Code likho

Reference 2 joins ki chain likhta hai. Doosra tab pehle aisi lines banata hai jinke saath city ho.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 par order 3 gayab hai: product 30 ka Kochi price nahi hai, aur inner join sirf matches rakhta hai.

> **Note:** Apne data par `priced_lines` ko lines ki asli ginti se compare karo. Bada number matlab join ne rows badha diye.

**Time complexity:** har line primary key index se apna price dhoondhti hai, phir grouping aur sorting `O(n log n)` leti hai.

**Common mistakes:** price ko sirf product par join karna, `LEFT JOIN` use karna, aur `quantity` bhool jaana.
