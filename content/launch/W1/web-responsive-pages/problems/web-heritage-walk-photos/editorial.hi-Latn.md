## Idea

Har picture ka apna ek size hota hai. Hume use naya size nahi dena. Bas ek **limit** lagani hai: column se chaudi kabhi nahi. Jo us limit se chhota hai, wo jaisa hai waisa hi rehta hai.

## Kadam-kadam

**1. Limit lagao.** 100% yaani parent ki width, yahan `.photo` ki:

```css
.photo img {
  max-width: 100%;
}
```

Stepwell 960 px chauda hai, isliye 343 px ke column me 343 px par ruk jaata hai. Coin 180 px chauda hai. Wo limit tak pahunchta hi nahi, isliye use kuch nahi hota.

**2. Height ko saath chalne do.** HTML me `height="640"` likha hai, aur browser ise CSS ki height jaisa hi maanta hai. Width 343 px ho gayi, par height ab bhi 640 px hai: picture dab gayi. Height ka kaam browser ko wapas do:

```css
.photo img {
  max-width: 100%;
  height: auto;
}
```

Ab browser shape se khud hisaab lagata hai: 343 × 640 / 960, yaani lagbhag 229 px.

## Aam galtiyan

- **`width: 100%`.** Ye size hai, limit nahi. Badi pictures sahi lagti hain, par coin 180 px se khinch kar poore column jitna ho jaata hai. Aise khinchi hui photo dhundhli dikhti hai.
- **`height: auto` bhool jaana.** Pictures fit ho jaati hain, par sab patli aur lambi.
- **`.photo` par `overflow: hidden`.** Page ka scroll ruk jaata hai, kyunki har picture ka right hissa kat gaya.
- **Sabke liye ek hi height.** Dekhne me saaf lagta hai, par chhota coin khinch jaata hai ya oonche gate ka upar ka hissa chala jaata hai.

## Width aur height HTML me kyun rehte hain

Man karta hai ki dono attributes hata dein. Mat hatao. `width="960" height="640"` se browser ko picture aane se **pehle** hi shape pata hota hai, aur wo sahi jagah khaali rakhta hai. Inke bina jagah shuru me 0 px oonchi hoti hai, aur picture aate hi text neeche kood jaata hai. Slow connection par padhne wala apni line kho deta hai.

## Agla kadam

Phone ab bhi badi file hi download karta hai, bas chhoti dikhata hai. `srcset` me tum ek hi photo ke kai size likhte ho, aur `sizes` batata hai ki wo kitni chaudi dikhegi; file browser chunta hai. `picture` isse aage jaata hai: phone ko alag tarah se kati hui photo de sakta hai, ya pehle naya file format de sakta hai. CSS ki do lines wahi rehti hain.

## Poora solution

[[code-tabs]]
