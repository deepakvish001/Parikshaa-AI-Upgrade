## Samasya

Har cinema ke liye nikalo ki ek saath sabse zyada kitni cars andar thi aur aisa pehli baar kab hua.

## Samasya samjho

Andar ki ginti sirf car aane ya jane par badalti hai.

> **Note:** Ek lambe stay se overlap karna aur ek saath andar hona alag baat hai. 2 chhoti visits dono us se overlap kar sakti hain aur aapas me kabhi na milein.

## Hal tak pahuncho

**Kyun ye example?** Ek car 18:00 par nikalti hai aur doosri 18:00 par aati hai. Rule kehta hai ki wo kabhi saath nahi hoti, to barabar time ka order matter karta hai.

Har slip ko events me todo: `in_at` par `+1` aur `out_at` par `-1`. NULL `out_at` ka koi nikalne wala event nahi banta. Un 2 lists ko `UNION ALL` se jodo, jo ek jaisi rows ko bachata hai.

Har cinema ka running `SUM(step)`, time se ordered, andar ki cars ki ginti hai. `at, step` se order karo: ek hi minute par `-1` pehle aata hai, to nayi car ginne se pehle purani nikal jati hai.

Phir har cinema ki rows ko cars (zyada pehle) aur time se rank karo. Row number 1 jawab hai.

Doosra tareeka: ginti sirf car aane par badh sakti hai. To har `in_at` par us waqt andar wali cars ko join karke gino.

## Code likho

[[code-tabs]]

`ROWS` frame rakho, taki har event 1 step jode.

## Jaancho aur seekho

Aisi car jo nikli hi nahi, ek hi minute par swap, aadhi raat paar wala stay aur 2 barabar peaks try karo.

**Time complexity:** event wala tareeka 2N rows sort karta hai, `O(N log N)`. Arrival par ginna cars ke jode compare karta hai aur `O(N^2)` tak ja sakta hai.

**Takeaway:** intervals ko +1 aur -1 banao, aur `ORDER BY` likhne se pehle ties tay karo.
