## Samasya

**Saare bills urgency ke hisaab se lagao: disconnect, overdue, due, paid, aur bina check wale sabse aakhir mein.**

## Samasya samjho

Kuch filter ya calculate nahi karna. Poora kaam rows ka order hai.

> **Note:** SQL text ko letter by letter sort karta hai. Use nahi pata ki overdue, due se zyada zaroori hai.

- Doosri key: `amount`, bade se chhota.
- Teesri key: `bill_id`, chhote se bada.

## Hal tak pahuncho

1. Ek `due` aur ek `overdue` bill. **Kyun ye example?** Alphabetical order galat wale ko pehle rakhta hai.
2. Ek bill jiska status NULL hai. **Kyun ye example?** SQLite ascending sort mein NULL ko pehle rakhta hai, par desk ko wo aakhir mein chahiye.

Ilaaj ye hai ki apne banaye number se sort karo. `CASE status` har shabd ko uski jagah deta hai, 1 se 4 tak, aur `ELSE 5` baaki sab ko, NULL samet, aakhir mein bhejta hai. `CASE` `ORDER BY` ke andar rehta hai, isliye output mein nahi dikhta.

Ek galat raasta jo aasaan lagta hai, wo hai `ELSE` chhod dena. Tab bina check wale bills ko NULL milta hai aur wo call list mein sabse upar aa jaate hain.

## Code likho

Pehla tab ranks `ORDER BY` ke andar likhta hai. Doosra unhe ek chhote CTE mein rakhkar join karta hai; jab yahi order kai jagah chahiye tab ye kaam aata hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein ranks 4, 2, 1 aur 2 hain. Bill 3 sabse pehle aata hai, phir bills 4 aur 2 amount ke hisaab se, phir bill 1.

**Time complexity:** ek scan aur teen keys par sort, `O(N log N)`. `status` par index ye order nahi de sakta, kyunki hum computed value se sort kar rahe hain.

**Jab alphabet tumhara order na ho, to apne chune number se sort karo.**
