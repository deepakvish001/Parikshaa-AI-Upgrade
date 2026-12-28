## Idea

Page par kya dikhega, ye sirf do cheezon par hai: search field ka text aur box ka tick. Isliye ek hi function rakho, `render`, jo dono ko dekhe aur list ko zero se banaye. Pehle page par kya tha, ye kisi ko jaanne ki zaroorat nahi.

## Kadam-kadam

**1. Tay karo kya mel khaata hai.** Dono niyam ek hi jagah hain, isliye wo hamesha saath chalte hain:

```js
function matching(words) {
  return TIFFINS.filter((tiffin) =>
    tiffin.name.toLowerCase().includes(words.toLowerCase()) &&
    (tiffin.veg || !veg.checked));
}
```

Har naam `includes("")` hota hai, isliye khaali search ke liye alag case nahi chahiye. Aakhri line ko aise padho: "ye veg hai, ya hume farak nahi padta".

**2. Rows banao.** Har tiffin ke liye `createElement` se ek `<li>` banao, aur sabko ek saath badal do:

```js
list.replaceChildren(...found.map(rowOf));
```

`replaceChildren` purani rows hata kar nayi rows ek hi baar me rakhta hai. List khaali ho to wo bas hata deta hai.

**3. Batao kya hua.** Upar wali line ke teen roop hain: koi nahi, ek, kai. "Koi nahi" wale roop ke bina khaali list aisi lagti hai jaise page kharab ho gaya.

**4. Suno, aur shuru me ek baar banao.**

```js
search.addEventListener("input", render);
veg.addEventListener("change", render);
render();
```

Aakhri call bhoolna aasaan hai. Uske bina pehli key tak page khaali rehta hai.

## Aam galtiyan

- **Hataye bina jodna.** Sirf `append` se list har key ke saath badhti hai, aur ek hi tiffin paanch baar dikhta hai.
- **Do jagah do filter.** Box ka apna code ho to wo search ko bhool jaata hai, aur search box ko.
- **Sirf ek taraf ko chhota karna.** `"Rajma"` me `"rajma"` nahi hai. `toLowerCase()` dono taraf chahiye.
- **Type kiye text ke liye `innerHTML`.** Koi `<b>hi</b>` type kare to tags gayab ho jaate hain aur text bold ho jaata hai. Asli site par yahi chhed kisi ajnabi ko script chalane deta hai. Insaan se aayi har cheez ke liye `textContent` use karo.

## Poora solution

[[code-tabs]]
