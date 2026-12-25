## Samasya

**Har debit ke liye batao wallet ne kitna diya, card ne kitna, aur kitna usable balance bacha, sabse jaldi expire hone wala credit pehle kharch karte hue.**

## Samasya samjho

Kisi credit mein aaj kitna bacha hai, ye har pichhle debit par aur un dinon kaun se credits zinda the, is par tika hai. Credits minus debits ka running `SUM` lapse hua paisa nahi dekh sakta.

> **Note:** Jab ek step balances ka poora set badalta hai jise agla step padhta hai, to aisa recursive CTE chahiye jo wo set state mein leke chale.

## Hal tak pahuncho

Credit A (100) 10 November ko expire hota hai, credit B (200) baad mein. 5 ko 60 aur 20 ko 50 kharch karo. A ke bache 40 gayab ho jate hain aur balance 150 hai, 190 nahi. **Kyun ye example?** Ye dikhata hai ki seedha ghatana galat hai.

Har user ke debits ko number do. Ek JSON object `credit_id -> remaining` saath rakho. Ek debit mein usable credit `MIN(rem, MAX(0, amount - ahead))` deta hai, jahan `ahead` kharch ke order mein pehle wale credits ka usable paisa hai. Window sum se `ahead` milta hai.

## Code likho

Doosra tab wahi state rakhta hai par har recursive step mein ek hi credit se leta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein user 2 ko 80 chahiye, uske paas 50 hai, aur card 30 deta hai.

**Time complexity:** har user ke D debits aur C credits ke liye `O(D × C log C)`; aakhri debit ke baad recursion khatam.

**Aam galtiyan:** seedha `expires_on` par sort (SQLite NULL ko pehle rakhta hai), expiry wale din par `>`, `credited_on` se pehle credit kharch karna, aur `credited_on` se order karna.
