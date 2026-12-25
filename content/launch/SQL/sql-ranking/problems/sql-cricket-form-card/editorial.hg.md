## Samasya

**Har player ka sabse recent batting score dikhao.**

## Samasya samjho

Hume har player ki ek poori row chahiye, sirf latest date nahi. "Latest" pehle `match_date` se tay hota hai, phir `innings_id` se. Jis row me `runs` NULL hai, wo is card ke liye innings hi nahi hai.

> **Note:** "Har group ki sabse nayi ek row" ke liye hamesha poora ordering chahiye. Agar do rows barabar ho sakti hain, to batao kaun jeetegi.

## Hal tak pahuncho

**Kyun ye example?** Ek player ne 2 November ko 34 banaye, phir 9 November ko "did not bat" hai. Card par abhi bhi 34 dikhna chahiye. Isliye NULL rows ko numbering se **pehle** hatana hai.

`MAX(match_date)` per player sirf date deta hai, aur us date par wapas join karo to double-header me do rows aa jaati hain. Iski jagah har player ki innings ko naye se purane order me number do aur number 1 rakho.

## Code likho

`runs IS NOT NULL` filter karo, `ROW_NUMBER()` ko player ke hisaab se partition karke date aur id dono descending me order karo, phir `rn = 1` rakho aur naam join karo. Doosre tab me row tabhi rehti hai jab usse baad ki koi counted innings na ho.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample me Asha aur Meera ki NULL rows sabse pehle hat jaati hain, isliye 34 aur 52 unke number 1 ban jaate hain. Ravi ka 0 asli score hai aur rehta hai. Jis player ki sirf NULL rows hain, uske paas kuch nahi bachta, to wo list me nahi aata.

**Time complexity:** ek scan, phir counted rows ka player, date aur id par sort: `O(N log N)`. `(player_id, match_date, innings_id)` par index ho to sort bach sakta hai.

> **Note:** Window function usi query ke `WHERE` me nahi aa sakta, isliye CTE me number dete hain aur bahar filter karte hain.

**Common mistakes:** `innings_id` par tie-break na dena; pehle number dena aur NULL rows baad me hatana, jisse poora player hi gayab ho jaata hai.
