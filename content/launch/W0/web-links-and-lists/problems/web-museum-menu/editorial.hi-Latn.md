## Idea

Menu do sawaalon ka jawaab deta hai: main kahan ja sakta hoon, aur main hoon kahan? Teen links pehle sawaal ka jawaab de rahe the. Dial ki sui doosre ka jawaab deti hai, par sirf unhe jo use dekh sakte hain. `aria-current="page"` sabko batata hai: screen reader kehta hai "Today, link, current page".

## Teen tags, teen kaam

- `<nav>` kehta hai ki ye links site me ghoomne ka raasta hain. Screen reader seedha uspar ja sakta hai, ya use chhod kar aage badh sakta hai.
- `<ul>` aur `<li>` batate hain ki kitne raaste hain: "list, 3 items". Ye jaanne ke liye saare links par jaana nahi padta.
- `<a>` asli kaam karta hai. Wo page tak le jaata hai.

## Wahi menu, par poora wahi nahi

Dono pages wahi shabd usi order me dikhate hain, isliye log bina soche unhe dhoondh lete hain. Sirf nishaan khisakta hai:

```html
<!-- index.html -->
<li><a href="index.html" aria-current="page">Today</a></li>
<li><a href="radios.html">Old radios</a></li>

<!-- radios.html -->
<li><a href="index.html">Today</a></li>
<li><a href="radios.html" aria-current="page">Old radios</a></li>
```

Styles isi attribute ko dhoondhte hain: `nav [aria-current="page"]`. Isliye jo dikhta hai aur jo bola jaata hai, wo kabhi alag nahi ho sakta.

## Aam galtiyan

- **Sirf class.** `class="active"` sui bana sakti hai, par class bas styles ke liye ek naam hai. Use koi sunta nahi.
- **Menu nishaan ke saath copy hua.** Tum ek page poora karte ho, menu doosre me copy karte ho, aur attribute bhool jaate ho. Tab radios wala page kehta hai ki tum `Today` par ho.
- **Naya nishaan joda, purana reh gaya.** Do current page utne hi bure hain jitna ek bhi na hona.
- **Nishaan `<li>` par.** Insaan ek link se doosre link par jaata hai, isliye nishaan link par hi hona chahiye.

Har copy ke baad page kholo aur sui ko dekho.

## Poora solution

[[code-tabs]]
