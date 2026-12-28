## Idea

Koi colour akela readable nahi hota. Farak **jodi** se padta hai: text kitna light hai aur uska background kitna light hai. Isliye ek ek hissa lo, pehle background dekho, aur light aur dark ke doosre sire se paint chuno.

## Kadam-kadam

**1. Paints ko chhaanto.** Cream, Cashew aur Turmeric light hain. Mint, Jamun aur Tamarind dark hain. Chilli aur Tea bhi kaafi dark hain.

**2. Aasaan jodiyan pehle lo.** Breakfast ka background halka hai, isliye use dark text chahiye. Lunch aur dinner dark hain, isliye unhe light text chahiye:

```css
.breakfast { color: #124f37; }
.lunch { color: #fff8ec; }
.dinner { color: #e6d3b1; }
```

Headings, timing aur dishes ko colour apne meal se milta hai, kyunki `color` inherit hota hai.

**3. Box ke andar ke box par dhyan do.** `.price` tag bhi text colour inherit karta hai, par uska apna halka background hai. Rule na ho to lunch ka light text halke tag par aa jaata hai. Isliye tag apna colour khud set karta hai.

**4. Size se limit badalti hai.** Mote, bade akshar aasaani se dikhte hain, isliye title ko sirf 3 chahiye. Yellow par Chilli 3.5 deta hai: `.title` ke liye theek, usi yellow par chhoti `.date` ke liye kamzor.

## Saari jodiyan jo pass hoti hain

| Hissa | Paints aur unka contrast |
|---|---|
| `.title` | Chilli 3.5, Tea 3.7, Mint 5.2, Jamun 7.4, Tamarind 9.1 |
| `.date` | Mint 5.2, Jamun 7.4, Tamarind 9.1 |
| `.breakfast` | Chilli 5.5, Tea 5.7, Mint 8.0, Jamun 11.4, Tamarind 14.0 |
| `.lunch` | Turmeric 5.2, Cashew 6.5, Cream 9.0 |
| `.dinner` | Turmeric 7.4, Cashew 9.3, Cream 12.9 |
| `.price` | Chilli 5.2, Tea 5.4, Mint 7.6, Jamun 10.9, Tamarind 13.3 |
| `.notice` | Jamun 5.4, Tamarind 6.6 |

Numbers ek decimal ke baad kaat diye gaye hain, jaise meter par.

## Aam galtiyan

- **Orange par light text.** Dikhne me rangeen hai, par orange khud kaafi light colour hai: Cream sirf 2.3 deta hai. Yahan dark text jeetta hai.
- **Poore yellow head ke liye ek hi colour.** Jo title ke liye kaafi hai, wo chhoti date ke liye kamzor ho sakta hai.
- **Tags ko bhool jaana.** Breakfast me wo theek dikhte hain aur lunch me gayab ho jaate hain, isliye har wo jagah dekho jahan class lagi hai.
- **Background badal dena.** Meter green ho jaata hai, par kaam deewar ka paint waisa hi rakhne ka tha.
- **Sirf apni aankhon par bharosa.** Dhoop me phone par wahi page padhna bahut mushkil hota hai. Isiliye ek number hai.

## Poora solution

[[code-tabs]]
