## Idea

`px` kehta hai "itna lamba, chahe kuch bhi ho". `rem` kehta hai "**page ke letters ki itni guna**". Jo padhne wala bada text maangta hai, wo page ke letters badalta hai. Isliye jo bhi cheez padhne se judi hai wo `rem` me honi chahiye, aur sab kuch ek hi number ke peeche chalta hai.

## Kadam-kadam

**1. px ko rem me badlo.** Page 16px se shuru hota hai, isliye 16 se bhaag do:

| px | ÷ 16 | rem |
|---|---|---|
| 24 | 1.5 | `1.5rem` |
| 28 | 1.75 | `1.75rem` |
| 18 | 1.125 | `1.125rem` |
| 12 | 0.75 | `0.75rem` |
| 36 | 2.25 | `2.25rem` |
| 14 | 0.875 | `0.875rem` |

Shuru me kuch bhi alag nahi dikhta, aur yahi sahi hai.

**2. Jagah ko bhi badhne do.** Bade letters ke aas-paas zyada jagah chahiye. Padding `rem` me ho to parchi ka roop wahi rehta hai; lagta hai wahi parchi paas se dekh rahe hain:

```css
.line {
  padding: 0.75rem 0;
  font-size: 1.125rem;
}
```

**3. Border px me rehne do.** Border ek khinchi hui line hai. Use koi padhta nahi, isliye uske mote hone ki koi wajah nahi. `px` buri unit nahi hai; jo cheez waisi hi rehni chahiye, uske liye wahi sahi hai.

## Is page ke bahar ye kyun zaroori hai

Bahut log apne browser ya phone me bade letters set karte hain aur kabhi koi button nahi dabate. Wo setting bhi `<html>` ka font size isi tarah badalti hai, bas page ne use `px` me pakka na kiya ho. `rem` ke size use maante hain, aur `px` ke font size use nazarandaaz kar dete hain.

## Aam galtiyan

- **Sirf letters `rem` me.** Shabd bade ho jaate hain, jagah nahi, aur lines dabi hui lagti hain.
- **Sabse chhota text bhool jaana.** Madad ki sabse zyada zaroorat note ko hi hai.
- **`html { font-size: 62.5%; }`.** Isse `1rem` 10px ho jaata hai aur hisaab aasaan. Par yahan button page ko 20px karta hai, aur 10px par bani parchi achanak dugni ho jaati hai. Iski jagah 16 se bhaag do.
- **Border `rem` me.** `0.125rem` 16px par sahi lagta hai, aur 20px par bhi, kyunki browser border ko neeche ke poore pixel par le aata hai. 24px par wo 3px ho jaata hai.

## Poora solution

[[code-tabs]]
