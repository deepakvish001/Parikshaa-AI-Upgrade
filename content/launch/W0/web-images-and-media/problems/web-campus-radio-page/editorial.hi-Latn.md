## Idea

Jo sun nahi sakta, use sound kuch nahi batata. Phone silent par ho to film ke shabd kho jaate hain. Jo dekh nahi sakta, uske liye frame ek band dabba hai. Isliye teeno ko **shabdon ka ek raasta** chahiye: transcript, captions, title.

## Kadam-kadam

**1. Player.** `controls` ke bina `<audio>` dikhta hi nahi. Uske saath browser play, volume aur ek bar deta hai, jo keyboard se bhi chalte hain.

```html
<audio controls>
  <source src="episode-12.mp3" type="audio/mpeg">
  <source src="episode-12.ogg" type="audio/ogg">
</audio>
```

Browser list me upar se neeche jaata hai aur pehli wo file bajata hai jo use aati ho. `type` dekh kar wo anjaan kism ki file ko bina mangwaye chhod deta hai. Ye ek hi episode ke do roop hain, do episode nahi.

**2. Transcript.** Player ke baad ek saada link. Ye Farida ke kaam aata hai, aur us student ke bhi jise bas ek line dhoondhni hai, ya jiska data khatam hone wala hai.

**3. Film.** `width` aur `height` film aane se pehle uski jagah bacha kar rakhte hain, jaise picture me. Phir CSS use usi aakaar me phone par bitha deta hai.

**4. Captions.** Ye apni alag file se aate hain, jisme har line ka time hota hai:

```html
<track kind="captions" srclang="en" label="English" src="tour.vtt" default>
```

`captions` me boli hui baat hoti hai, aur zaroori awaazein bhi, jaise "[door closes]". `subtitles` unke liye hain jo sunte hain par wo bhasha nahi jaante. `label` player ke menu me dikhne wala naam hai, aur `default` track ko chaalu kar deta hai.

**5. Frames.** `<iframe>` page ke andar ek aur page hai. Uska `title` andar jaane se pehle bata deta hai ki wahan kya hai.

## Aam galtiyan

- **`autoplay`.** Sound screen reader ki awaaz ko daba deta hai, aur poore kamre ko jaga deta hai. Waise bhi kai browsers ise rok dete hain.
- **Saare frames ka ek hi title.** "Frame, frame" ya wahi naam do baar sun kar koi chun nahi sakta.
- **Captions ke liye `<source>`.** `<source>` usi film ki doosri file hai. Time wale shabdon ko `<track>` chahiye.
- **Transcript ki jagah fallback text.** `<audio>` ke andar ka text sirf wo browsers dikhate hain jo is tag ko nahi jaante.

## Poora solution

[[code-tabs]]
