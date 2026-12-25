## Samasya

**Wo admissions list karo jo usi patient ke ghar jaane ke 30 din ke andar hui.**

## Samasya samjho

Hume sirf itna jaanna hai ki pichhli stay **maujood hai**. Uska koi column nahi chahiye.

> **Note:** Gap pichhle **discharge** se shuru hota hai, pichhle admission se nahi.

## Hal tak pahuncho

1. Ek patient jiski aaj se pehle 2 haal ki stays hain. **Kyun ye example?** Join row repeat karta hai, `EXISTS` nahi.
2. 10 hafte ki pehli stay, phir 5 din baad wapsi. **Kyun ye example?** Admission dates door hain, phir bhi ye bounce-back hai.
3. Day-care stay: usi din andar aur bahar. **Kyun ye example?** `p.stay_id <> s.stay_id` ke bina wo khud se match ho jaati.

NULL `discharged_on` dono date tests fail karta hai, isliye khuli stays apne aap hat jaati hain.

## Code likho

Pehli query `EXISTS` use karti hai. Doosri join karke `DISTINCT` se repeats hataati hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein stay 2 ko stay 1 milti hai, jo 18 din pehle khatam hui. Stay 4 ko sirf 73 din pehle khatam hui stay milti hai.

`(patient_id, discharged_on)` par index ho to `n` stays ke liye time complexity lagbhag `O(n log n)` hai. Index na ho to har check table scan kar sakta hai.

**Aam galtiyan:** bina `DISTINCT` join; admission dates compare karna; patients ko naam se match karna.

**Aage socho:** pichhle discharge ko kitne din hue ye dikhana ho, to doosri subquery mein matching stays ka `MAX(discharged_on)` lo aur `julianday` se ghatao.
