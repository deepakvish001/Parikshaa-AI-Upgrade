## Idea

`timings.html` jaisa address ye nahi batata ki file duniya me kahan hai. Wo kehta hai: **jahan main hoon wahin se shuru karo, aur mere saath me dekho.** Isliye `href` likhne se pehle poochho ki tum kis file me likh rahe ho, aur wo file kahan rakhi hai.

## Teen raaste

**1. Saath me.** `index.html` aur `timings.html` ek hi jagah hain. Sirf naam kaafi hai.

**2. Neeche, folder ke andar.** `index.html` se pehle `shelves` me jao, phir page lo:

```html
<a href="shelves/stories.html">Story books</a>
```

**3. Phir upar.** Ab tum `shelves` ke andar likh rahe ho. Tumhare saath sirf `stories.html` hai. Do dots aur ek slash ek folder upar le jaate hain:

```html
<a href="../index.html">Back to the front desk</a>
```

`stories.html` ke upar wale hisse ko dekho: uske styles `../style.css` se aate hain, isi raaste se. Folder ke andar folder ho, to `../../` do baar upar jaata hai.

Tum `./timings.html` bhi likh sakte ho, jisme ek dot ka matlab "yahin" hai, ya `/timings.html`, jo site ke sabse upar se shuru hota hai. Is site par dono sahi hain.

## Aam galtiyan

- **Folder chhoot gaya.** `index.html` me `href="stories.html"` front desk ke saath me dekhta hai, aur wahan kuch nahi hai.
- **Wapsi me dots nahi.** `shelves` ke andar `href="index.html"` asal me `shelves/index.html` dhoondhta hai. Pehla page theek lagta hai, isliye ye galti der se dikhti hai. Har page par har link ko ek baar click karo.
- **Bada letter.** `Stories.html` tumhare computer par chal sakta hai aur server par toot sakta hai.
- **Bina `href` ka `<a>`.** Wo bas saade shabd hain. Us par click nahi hota, aur Tab key use chhod deti hai.

## Poora solution

[[code-tabs]]
