## Samasya

**Floors ko list karo, sabse bheed wale washrooms pehle.**

## Samasya samjho

Sort wali value table mein stored nahi hai. Woh `residents` ko `washrooms` se divide karke banti hai. SQL yeh calculation seedha `ORDER BY` mein likhne deta hai, chahe hum use select na karein.

> **Note:** SQLite mein integer ko integer se divide karo to integer aata hai: `9 / 2` 4 hai, 4.5 nahi.

Barabari `block` aur phir `floor_no` se tootti hai, jo milkar ek hi floor batate hain, to order total hai.

## Hal tak pahuncho

9 residents aur 2 washrooms wale floor ko 8 residents aur 2 washrooms wale floor se compare karo. **Kyun ye example?** Asli values 4.5 aur 4 hain, par integer division dono ko 4 bolta hai, aur phir block ka naam galat faisla kar deta hai.

`1.0` se multiply karne par pehla number decimal ban jaata hai, to division fraction bachata hai.

Sirf `residents` se sort karna bhi fail hota hai: 40 students aur 8 washrooms mein bheed 12 students aur 1 washroom se kam hai.

Bina residents wale floor ki value 0 hoti hai aur woh ant mein jaata hai. Zero se division nahi hota, kyunki har floor par washroom hai.

## Code likho

Ek expression ko pehli sort key banao, descending, aur uske baad dono tie-break column.

[[code-tabs]]

## Jaancho aur seekho

Sample par values 15, 10, 8, 8 aur 6 hain, aur barabari mein floor 2 floor 3 se pehle aata hai.

**Time complexity:** database `n` rows mein se har ek ki value nikalta hai aur `O(n log n)` mein sort karta hai. Is expression se sort karne mein normal column index kaam nahi aata.

**Common mistakes:** integer division, sirf residents se sort karna, ya `floor_no` ko `block` se pehle likhna.
