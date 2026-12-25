## Samasya

**Har rider ke shift time ko bag mein orders ki ginti ke hisaab se baanto, aur ek saath sabse zyada ginti batao.**

## Samasya samjho

Do tarah ke intervals, shifts aur orders, ek doosre ko kaat-te hain. Orders ki lambai jodne se stacked minutes do baar ginte hain aur breaks bhool jaate hain.

> **Note:** Rider ki haalat sirf tab badalti hai jab shift shuru ya khatam ho, ya order uthe ya drop ho.

## Hal tak pahuncho

**Kyun ye example?** Subah ki shift mein 10:50 par utha aur 15:20 par drop hua order dono shifts mein ginta hai, par beech ke break mein nahi.

Timeline ko har badlav par kaato. Chaar tarah ke events likho, har ek mein do numbers: duty ka badlav aur bag ka badlav. Running sums har event ke baad ki haalat dete hain, aur `LEAD` batata hai woh haalat kab khatam hui. Har slice ki lambai, duty flag aur order count mil jaata hai.

Woh slices rakho jinme duty zero se upar aur lambai positive ho, phir count ke hisaab se jodo. Ek hi minute ke events se zero lambai wali slices banti hain; unhe hatane se ties ka order jawab nahi badal sakta, peak bhi nahi.

## Code likho

Pehle har order ke saath woh shift jodo jisme woh utha tha, taaki gayab drop time bhar sake. Ek named window use karo taaki dono sums aur `LEAD` ek hi order dekhein, aur `riders` se `LEFT JOIN` karo. Doosra tab alag cut points banata hai aur har slice ko cover karte orders ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 ke R1 ki slices 10, 20, 10, 20 aur 60 minutes ki hain, orders 0, 1, 2, 1 aur 0: 70 idle, 40 single, 10 stacked, peak 2.

**Time complexity:** `E` events ko ek sort chahiye, `O(E log E)`. Cut-point wala tareeka har slice ke liye rider ke orders dekhta hai, jo vyast riders ke liye dheema hai.
