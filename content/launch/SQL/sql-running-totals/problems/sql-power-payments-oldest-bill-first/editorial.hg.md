## Samasya

Har meter ka paisa uske bills par baanto, purana pehle, aur dikhao ki kitna paid hai, kitna baaki hai aur har bill kab clear hua.

## Samasya samjho

Payments par bill number nahi hota. `paid` ke liye sirf bills ka order aur kul paisa matter karta hai.

> **Note:** `bills` ko seedha `payments` se join karke total mat karo. Har bill har payment ke saath dobara aata hai aur totals phool jate hain.

## Hal tak pahuncho

**Kyun ye example?** Bills 500, 700, 400 aur 800 rupaye ka paisa. Pehla bill poora bharta hai, doosra adha-adhura, aur teesre ko kuch nahi milta.

Bills ko ek ke baad ek rakho. Running total `owed_upto` batata hai ki har bill kahan khatam hota hai, to wo `owed_upto - amount` se shuru hota hai. Is bill ke liye bacha paisa kul payment minus ye shuruaat hai. Ye negative ho sakta hai, matlab 0, ya bill se zyada, matlab `amount`. To ise `MIN` aur phir `MAX` se seemit karo.

Bina payment wale meter ke liye `LEFT JOIN` aur `COALESCE` chahiye.

`cleared_on` ke liye payments ka bhi running total rakho. Jis pehle payment par wo `owed_upto` tak pahunchta hai, usi ne aakhri rupaya bhara. Aisa payment nahi to NULL.

Doosra tareeka har payment ko rupayon ka apna hissa deta hai aur har bill se uska overlap jodta hai.

## Code likho

Pehla tab running totals compare karta hai; doosra hisson ka overlap leta hai.

[[code-tabs]]

Bills ko `bill_month` se order karo, `bill_id` se kabhi nahi.

## Jaancho aur seekho

Advance, zero payment aur exact payment try karo.

**Time complexity:** sorting `O(N log N)` hai. `cleared_on` ki khoj har bill ke liye meter ke payments scan kar sakti hai, to lambi history mehngi padti hai.

**Takeaway:** amounts ki line ko number line par positions bana do.
