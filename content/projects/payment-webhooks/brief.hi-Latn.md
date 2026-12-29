## Background

Ek college fest apne ticket online bechta hai. Student UPI app me paise deta hai, aur phir payment gateway fest ke server ko batata hai: ye paisa aa gaya. Wo **webhook** se batata hai, yaani uske server se aapke server par ek request. Network jawab kho deta hai, isliye gateway do baar batata hai, ya das baar, ya ulte kram me.

## Aapka kaam

Server bana hua hai aur jo sunta hai sab maan leta hai. Samajhdaar hissa aap likho: kaun bol raha hai ye jaancho, har event ek hi baar gino, har receipt ek hi baar bhejo, aur aisa ledger rakho jo restart ke baad bhi sahi jude.

## Ye kya jaanchta hai

- Message kisne bheja, ye pakka karna
- Kaam jo ek hi baar hona chahiye, chahe kitni baar bola jaaye
- Ek hi pal ki das request ke beech faisla database ko karne dena
- Event jo der se, do baar ya ulte kram me aayein
- Paisa poore paise me, aisi rows me jo sirf judti hain
