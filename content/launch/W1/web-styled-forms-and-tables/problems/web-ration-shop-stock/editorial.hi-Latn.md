## Idea

Table pehle se bataati hai ki kaunsi row kya hai. `thead` me headings hain, `tbody` me data, `tfoot` me total. Isliye CSS ko poori table ke row numbers jaanne ki zaroorat nahi. Wo sirf **`tbody` ke andar ki har doosri row** maangti hai, aur headings aur total ko kabhi haath nahi lagta.

## Kadam-kadam

**1. Data ki har doosri row ko rang do.**

```css
tbody tr:nth-child(odd) {
  background: #e5ebfb;
}
```

`:nth-child` ek parent ke bachchon ko ginta hai. Yahan parent `tbody` hai, isliye ginti data ki pehli row se shuru hoti hai, har table me phir se. `odd` ka matlab hai 1, 3, 5 aur aage. Agle hafte nayi row aayi to wo apne aap sahi rang legi.

**2. Numbers ko right me rakho.**

```css
.num {
  text-align: right;
}
```

Number ko hum aakhri digit se samajhte hain: ikaai, dahaai, saikda. Jab har number ek hi jagah khatam hota hai aur decimal ke baad utne hi digits hote hain, to ikaai ke neeche ikaai aati hai. Bada number turant dikh jaata hai. Heading par bhi ye class hai, isliye wo apne numbers ke upar khadi hoti hai.

**3. Saare digits barabar chaude karo.** Bahut se fonts me 1 ki width 8 se kam hoti hai, isliye `112.5` aur `980.0` beech me ek line me nahi aate. `font-variant-numeric: tabular-nums` font se ek hi width wale digits maangta hai. Font me ek hi tarah ke digits hon to kuch nahi bigadta.

## Aam galtiyan

- **`tbody` ke bina `tr:nth-child(odd)`.** Heading row `thead` ka pehla bachcha hai, aur total `tfoot` ka pehla bachcha. Dono odd gine jaate hain. Yahan safed headings halke rang par aa jaati hain aur padhi nahi jaatin.
- **Columns ko jagah se chunna.** `td:nth-child(n + 3)` stock table ke liye sahi hai. Doosri table me numbers column 2 aur 4 me hain, aur clerk ka naam right me chala jaata hai.
- **Sirf `td.num`.** Headings left me reh jaati hain, apne numbers se door.
- **`text-align` par ruk jaana.** Kuch fonts me digits phir bhi ek doosre ke neeche nahi aate.

## Poora solution

[[code-tabs]]
