## Samasya

**Un bharti patients ki list banao jinka sabse naya temperature bukhaar wala hai.**

## Samasya samjho

Do choices order mein hoti hain. Pehle har patient ka latest temperature chuno. Phir check karo ki wo bukhaar hai ya nahi.

> **Note:** Subquery ke andar rakha filter badal deta hai ki **kaunsi row chuni jaayegi**. Bahar wala filter sirf chuni hui row ko test karta hai.

## Hal tak pahuncho

1. Raat ko bukhaar, abhi normal. **Kyun ye example?** Subquery ke andar `temp_c >= 38.0` purana bukhaar dhoondh leta.
2. Aakhri row mein temperature nahi hai. **Kyun ye example?** Use chhodna hai, isliye `IS NOT NULL` andar aata hai.
3. Purani reading der se type hui. **Kyun ye example?** Sabse bada id latest time nahi hota.

Subquery `a.admission_id` use karti hai, isliye wo har patient ke liye dobara chalti hai. Isi ko correlated subquery kehte hain. 2 keys par `ORDER BY` aur `LIMIT 1` theek 1 row id dete hain.

## Code likho

Pehli query correlated subquery use karti hai. Doosri `ROW_NUMBER` se rows number karti hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Asha ki subquery reading 2 (38.6) deti hai aur Dolly ki reading 6 (38.0). Dono `>=` pass karte hain.

`(admission_id, taken_at)` par index ho to time complexity mein `R` readings ko join karke lookups chalana lagbhag `O(R log R)` aata hai, plus final sort. Index na ho to har lookup readings ko scan karta hai.

**Aam galtiyan:** poori table ka `MAX(taken_at)`; bukhaar wala test subquery ke andar; NULL temperature bhool jaana.

**Aage socho:** jinka bukhaar badh raha hai unki list chahiye, to latest se pehle wali reading bhi nikalo aur dono values compare karo.
