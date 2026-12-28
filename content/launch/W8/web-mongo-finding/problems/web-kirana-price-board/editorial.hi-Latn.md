## Idea

Page ek lambi, order me lagi list par khuli **khidki** hai. Wahi list har baar unhi pages me kate, iske liye pehle order pakka hona chahiye. Tabhi "4 chhodo, 4 do" ka koi matlab hai.

## Ek-ek kadam

**1. Aisa order jisme koi shak na ho.** Sirf daam dekho to ₹10 wale teen items kisi bhi order me aa sakte hain, aur wo order ek sawaal se agle sawaal tak badal bhi sakta hai. Tab koi item do pages par dikhega, ya kisi par nahi. Doosra field ise pakka karta hai:

```js
products.find().sort({ price: 1, name: 1 });
```

`1` matlab chhote se bada, `-1` matlab bade se chhota. Naam ka kaam sirf wahan hai jahan daam barabar hon.

**2. Pehle wale pages chhodo.** Page 1 par kuch nahi chhodna, page 2 par 4 ka ek page. Isliye `(page - 1) * PER_PAGE`.

**3. Pages gino.** 9 items me aakhri ek ke liye teesra page chahiye, isliye upar ki taraf round karo: `Math.ceil(9 / 4)` 3 hai. 8 items ke liye theek 2, aur 0 items ke liye 0. `if` ki zaroorat nahi.

**4. End ke baad.** Jitna hai usse zyada chhod diya, to cursor ke paas dene ko kuch bachta hi nahi, aur `toArray()` `[]` return karta hai.

## Aam galtiyan

- **4 ki list ko JavaScript me sort karna.** Tab tak database koi 4 items chun chuka hota hai, aur tum bas unhi ko sajaate ho.
- **`skip(page * PER_PAGE)`.** Pehla page kabhi kisi ko dikhta hi nahi.
- **`Math.floor(total / PER_PAGE) + 1`.** 9 items ke liye sahi, par 8 items ko ek khaali teesra page mil jaata hai.

`sort`, `skip` aur `limit` kis order me likhe, isse farak nahi padta: database hamesha pehle sort karta hai, phir skip, phir limit.

`skip` jo chhodta hai us par se bhi chal kar jaata hai. Badi dukaan ke page 5,000 ke liye log kaam par ye maangte hain: "is daam aur naam ke baad ke agle 4".

## Poora solution

[[code-tabs]]
