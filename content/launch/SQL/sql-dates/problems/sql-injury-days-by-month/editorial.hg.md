## Samasya

**Har cricketer ke liye har calendar month mein injury ki wajah se miss hue din gino.**

Ek injury kai mahino tak chal sakti hai, aur do injuries overlap bhi kar sakti hain.

## Samasya samjho

> **Note:** `back_on` woh pehla din hai jab player phir fit hai, isliye woh missed day nahi hai. Aakhri missed day usse ek din pehle hai.

- `back_on` NULL ho to player abhi bhi bahar hai, to `as_of` tak gino.
- `as_of` ke baad ka kuch nahi ginta.
- Do injuries wala ek din ek hi missed day hai.
- Jis mahine mein koi missed day nahi, uski koi row nahi.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein ek absence September se October mein jati hai, to use sirf shuru wale mahine mein nahi daal sakte.

`out_from` ke month se group karne par poora spell ek mahine mein chala jata hai. Sirf pehla aur aakhri mahina alag karne par lambe spell ke beech wale mahine phir bhi chhoot jate hain.

Safe unit din hai. Recursive CTE se har spell ko har missed day ki ek row mein badlo. Pehli row `out_from` hai; aakhri din `as_of` aur `back_on` se pichhle din mein se jo pehle aaye. Uske baad har row ka month nikalna aasaan hai.

`COUNT(DISTINCT day)` do spells ke common din ek hi baar ginta hai.

> **Note:** Year aur month ko saath group karo. Sirf month number do alag saalon ke February ko mila deta hai.

## Code likho

Pehla tab har spell ko failata hai. Doosra ek calendar banata hai aur har player aur date ke liye poochta hai ki koi spell use cover karta hai ya nahi.

[[code-tabs]]

## Jaancho aur seekho

Teen ya zyada mahino wala spell, `as_of` ke baad shuru hone wala spell, do overlapping spells aur leap February try karo.

**Time complexity:** spells kul `T` din cover karein to failana `O(T)` aur distinct din ke saath grouping `O(T log T)` hai. Calendar wala tareeka achhe index ke bina lagbhag players × days × spells ka kaam karta hai.

**Periods ko dinon mein todo, phir jaise chaho group karo.**
