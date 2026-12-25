## Samasya

**Har roll ke liye un label numbers ki ranges batao jinhe koi scan cover nahi karta.**

## Samasya samjho

Gap aapke paas row ki tarah nahi hota. Wo do maujood numbers ke beech ki khali jagah hai. Mushkil gaps roll ke dono siron par hote hain, jahan ek padosi number hota hi nahi.

> **Note:** Jis roll par ek bhi scan nahi, wo bhi output me aana chahiye, isliye sirf `scans` se nahi, `rolls` se shuru karo.

## Hal tak pahuncho

1 se 8 tak ka ek roll lo jiske scans 3, 4, 4 aur 7 hain. **Kyun ye example?** Isme shuru me gap hai, beech me hai, aakhir me hai aur ek scan repeat bhi hai.

Do kaalpanik scans jodo: `first_no - 1` = 0 aur `last_no + 1` = 9. Sorted distinct points bane 0, 3, 4, 7, 9. Ab har missing range do padosi points `a` aur `b` ke beech hai jahan `b > a + 1`, aur wo `a + 1` se `b - 1` tak chalti hai. Jawab mila 1 se 2, 5 se 6 aur 8 se 8. Dono siron ke liye alag case nahi chahiye, aur bina scan wale roll me bas do kaalpanik points bachte hain.

## Code likho

Points ko `UNION` se banao, jo repeat scans bhi hata deta hai. Galat readings ko andar aane se pehle hi filter karo. Phir `LEAD` har point ko usi roll ka agla point deta hai.

[[code-tabs]]

## Jaancho aur seekho

Ek label wala roll, poora scan hua roll (koi row nahi) aur `last_no` ke theek baad wali galat reading check karo. **Time complexity:** `UNION` aur window ke peeche ka sort `N` scans ke liye `O(N log N)` hai. Numbers ek ek karke banaye hi nahi jaate, isliye bada roll bhi mehenga nahi padta.
