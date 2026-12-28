Bus stand ka ticket counter din bhar ticket office ke server se seats poochta hai. Server ka har jawab ek **status code** se shuru hota hai, teen digits ka number. Pehla digit jawab ki **class** batata hai:

- `1`: sirf jaankari, asli jawab baad mein aayega
- `2`: kaam ho gaya
- `3`: kahin aur jaakar dekho, ya ek kadam aur chahiye
- `4`: poochne wale se galti hui
- `5`: server se kaam nahi ho paya

Counter ka program purana hai aur kuch hi codes jaanta hai. Iske liye HTTP ka ek rule hai: jis client ko aisa code mile jise wo **nahi** jaanta, use wo usi class ke code `x00` jaisa maane, jahan `x` pehla digit hai. Ye tab bhi sahi hai jab `x00` khud uski jaani hui list mein na ho. Jo code wo jaanta hai, wo waisa hi use hota hai.

**`readLog(known, log)` likho.** `known` un codes ka array hai jo program jaanta hai, sab alag alag. `log` din bhar aaye codes ka array hai, kram mein. Ek array return karo jisme do arrays hon:

1. `log` ke har code ke liye, usi kram mein, wo code jis par program kaam karta hai;
2. paanch numbers: log ke kitne jawab class 1, 2, 3, 4 aur 5 mein hain. Har jawab gina jaata hai, code jaana hua ho ya nahi.

Function ke aas paas ka program input padhta hai aur print karta hai.
