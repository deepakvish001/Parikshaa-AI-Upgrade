**`jar-round.jsx` me `JarRound` chalao**: paani ke jars ki delivery list. Baaki files fixed hain. Id `load`, row classes aur buttons ke naam rakho.

- **Add house** list ke aakhir me naya ghar jodta hai, 1 jar ke saath. Bana hua component `AddHouse` `onAdd` ko text waise hi deta hai jaise likha gaya. Naam ke aas-paas ke spaces hatao. Kuch na bache to koi ghar nahi judta.
- **One more jar** us ghar ko ek jar aur deta hai. Ghar apni jagah par rehta hai.
- **Skip** us ghar ko nikaal deta hai.
- **New round** `houses.js` ki list `morning` wapas laata hai, uske apne jars ke saath.

Do gharon ka naam ek ho sakta hai. Button sirf apni row badalta hai.

Row par class `house` hai, naam `.house-name` me hai aur `1 jar` ya `2 jars` `.house-jars` me. Screen reader ke liye buttons ke naam hain `One more jar for Khan` aur `Skip Khan`.

`#load` list me jo hai use ginta hai: `3 houses, 6 jars`, ya `1 house, 1 jar`. Khaali list par `No houses left`.

**Example.** `Rao` jodo: Rao aakhri row hai, aur line kehti hai `4 houses, 7 jars`. Rao ke One more jar par click karo: `4 houses, 8 jars`.
