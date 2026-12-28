## Idea

Program khatam, to memory bhi khatam. Agle run ko jo pata hona chahiye wo file me hona chahiye, aur JSON object ko text banata hai aur text ko wapas object.

Mushkil hissa ek sawaal hai: register padha kyun nahi gaya? "Abhi hai hi nahi" aur "hai, par tooti hui hai", dono ek hi `catch` me aate hain, aur dono ka jawab ulta hai. Pehle me khaali register se shuru karo. Doosre me kuch mat chhuo: file me abhi bhi wo numbers hain jinhe koi insaan bacha sakta hai.

## Ek-ek kadam

**1. Padho, aur jis ek error ki ummeed hai uska naam lo.**

```js
} catch (error) {
  if (error.code !== "ENOENT") {
```

`ENOENT` ka matlab hai ki aisi koi file nahi. `JSON.parse` ke error me aisa code nahi hota, isliye wo tooti hui files ke saath jaata hai, aur wo file bhi jise padhne ki ijaazat nahi.

**2. Jodo.** `taken[block] ?? 0` naye block ko shuruaat deta hai.

**3. Likho, phir log.** Totals poore likhe jaate hain, isliye `writeFile`. Log sirf badhta hai, isliye `appendFile`: use purani lines padhni hi nahi padti. Dono tabhi, jab padhna theek se ho chuka ho.

## Pehle dekho, ya koshish karo?

`if (existsSync(path))` padhne me achha lagta hai, aur ek chhote sawaal ke liye theek hai. Par uska jawab sirf is pal ka hai. Dekhne aur padhne ke beech koi doosra program file hata sakta hai, aur tab padhna phir bhi throw karega. Toote hue text ke baare me bhi wo kuch nahi kehta, isliye `try` to chahiye hi. Koshish karke error pakadna ek hi baar poochhta hai, aur jawab hamesha sach hota hai.

## Aam galtiyan

- **Khaali `catch`.** Har error "pehla din" ban jaata hai, aur ek aadhi likhi file poora register mita deti hai.
- **Log ke liye `writeFile`.** Sirf sabse nayi line bachti hai.
- **Register padhne se pehle log likhna.** Run fail hua, phir bhi log kehta hai ki cans liye gaye.
- **`taken[block] += cans`** us block ke liye jo hai hi nahi: `undefined + 5` `NaN` hai, aur JSON use `null` likh deta hai.

## Kaam par

Tools apni settings bilkul aise hi rakhte hain: file nahi to aam settings, file tooti hui to ruko aur batao.

## Poora solution

[[code-tabs]]
