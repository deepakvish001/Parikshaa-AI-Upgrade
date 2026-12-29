**`readLog(known, log)` likho: log ke har HTTP status code ke liye wo code do jis par client kaam karta hai, aur har class ke jawab gino.** Status code ka pehla digit uski **class** hai:

- `1`: sirf jaankari, asli jawab baad mein aayega
- `2`: kaam ho gaya
- `3`: kahin aur jaakar dekho, ya ek kadam aur chahiye
- `4`: poochne wale se galti hui
- `5`: server se kaam nahi ho paya

Client kuch hi codes jaanta hai. HTTP ka rule: jis client ko aisa code mile jise wo **nahi** jaanta, wo use usi class ke code `x00` jaisa maane, jahan `x` pehla digit hai. Ye tab bhi sahi hai jab `x00` khud jaani hui list me na ho. Jaana hua code waisa hi use hota hai.

`known` un codes ka array hai jo program jaanta hai, sab alag. `log` din bhar aaye codes ka array hai, kram me. Ek array return karo jisme do arrays hon:

1. `log` ke har code ke liye, usi kram mein, wo code jis par program kaam karta hai;
2. paanch numbers: log ke kitne jawab class 1, 2, 3, 4 aur 5 mein hain. Har jawab gina jaata hai, code jaana hua ho ya nahi.

Function ke aas paas ka program input padhta hai aur print karta hai.
