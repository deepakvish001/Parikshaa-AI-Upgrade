## Idea

Dots kuch kaat-te nahi. Wo sirf dikhate hain ki **kata hua text kaisa lage**. Isliye har text ke liye do sawaal hain: text ko rokta kaun hai, aur us jagah dots kaun banata hai?

## Kadam-kadam

**1. Headline: ek line.** Teen properties saath kaam karti hain, aur har ek ka apna kaam hai:

```css
.headline {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
```

`white-space: nowrap` text ko doosri line par jaane se rokta hai. `overflow: hidden` box ke kinare ke bahar ka hissa chhupata hai. `text-overflow: ellipsis` usi kinare par teen dots lagata hai. Ek bhi hatao to dots gayab.

**2. Summary: lines gino.** `text-overflow` sirf ek line par chalta hai. Kai lines ke liye browser ke paas ginne wali property hai:

```css
.summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
```

Naam purane lagte hain kyunki purane hain. Aaj ke saare browsers inhe ab bhi padhte hain, par `-webkit-line-clamp` ko pehli do lines saath me chahiye. Hum naya naam `line-clamp` bhi likhte hain, aage ke browsers ke liye.

Ek line ka summary ek hi line ooncha rehta hai. Teen ek limit hai, oonchai nahi.

**3. Bina space ka shabd.** Line aam taur par space par toot-ti hai. Hashtag me space nahi, isliye wo kinare se bahar jaata hai, aur ab `overflow: hidden` uska ant bina dots ke chhupa deta hai. `overflow-wrap: anywhere` browser ko aisa shabd todne deta hai jab aur koi raasta na ho.

## Kya kaatna sahi hai?

Poora text ab bhi HTML me hai, isliye screen reader sab padhta hai. Jo log page dekhte hain unhe poori khabar tak ka raasta do, jaise ek link. Daam, tareekh ya chetavni kabhi mat kaato.

## Aam galtiyan

- **Bina kaate dots.** `overflow: hidden` ke bina `text-overflow: ellipsis` kuch nahi karta, aur headline agle card par chadh jaati hai.
- **Summary par `height: 72px`.** Lambe wale sahi lagte hain. "Nine runs in the last over." ke neeche do khaali lines aa jaati hain.
- **Sirf `max-height: 72px`.** Text teen lines ke baad rukta hai, par koi dots nahi batate ki aage aur hai.
- **Sirf aam shabdon se test karna.** Ek web address ya ek hashtag card ko todne ke liye kaafi hai.

## Poora solution

[[code-tabs]]
