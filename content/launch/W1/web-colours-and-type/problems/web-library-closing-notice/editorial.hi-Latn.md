## Idea

Notice ko koi pehle shabd se aakhri tak nahi padhta. Aankh sabse badi cheez dhoondhti hai, phir uske baad wali. Size, weight, jagah aur side use batate hain ki kahan jaana hai. Yahan shabd bilkul nahi badalte; **bas ye dikhne lagta hai ki kaunsi baat kitni zaroori hai**.

## Kadam-kadam

**1. Title sabse tez bolta hai.** Bada, mota aur beech me:

```css
.title {
  font-size: 40px;
  font-weight: 800;
  line-height: 1.1;
  text-align: center;
}
```

Weight 100 se 900 tak ka number hai; 400 normal hai aur `bold` ka matlab 700 hai. Bade letters ki lines ke beech kam jagah chahiye, isliye 1.1 kaafi hai. Zyada doge to title alag-alag lines me bikhra lagega.

**2. Body shaant hai.** Chhota text line dar line padha jaata hai, aur aankh ko agli line ki shuruaat dhoondhni padti hai. Zyada jagah (1.6) aur seedha left kinara uski madad karte hain:

```css
.body {
  font-size: 20px;
  line-height: 1.6;
  text-align: left;
}
```

**3. 1.6 ke saath unit kyun nahi.** Line height andar ke elements tak pahunchti hai. Akela number **number hi rehkar** pahunchta hai, aur har element use apne size se guna karta hai: text ke liye 32 px aur bade khulne ke samay ke liye 48 px. `1.6em` likhoge to browser ek hi baar, `.body` par, hisaab karta hai aur bana-banaya 32 px andar bhejta hai. Khulne ka samay khud 30 px ka hai, isliye phone par uski do lines chipak jaati hain.

**4. Sign-off.** `text-align: right` shabdon ko unke box ke andar khiskata hai, isliye dono lines ek hi kinare par khatam hoti hain, jaise kaagaz par dastkhat.

## Aam galtiyan

- **Line height par unit.** `1.6em`, `160%` aur `32px` sab sahi lagte hain, jab tak kisi child ka size alag na ho. Sirf number likho.
- **Sab kuch centre me.** Ek chhote title ke liye theek hai. Paragraph me har line alag jagah se shuru hoti hai, aur padhna thaka deta hai.
- **Title ke liye `bold`.** Iska matlab 700 hai, yahan maanga gaya 800 nahi. Agar font me 800 nahi hai, to browser apne paas ka sabse kareebi weight leta hai.
- **Sign-off ko margin se khiskana.** Box right me chala jaata hai, par uske andar ki chhoti line phir bhi left se shuru hoti hai. Shabdon ko `text-align` khiskata hai.

## Poora solution

[[code-tabs]]
