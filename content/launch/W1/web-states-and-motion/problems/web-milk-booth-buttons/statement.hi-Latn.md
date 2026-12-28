Gokul Milk Booth par koi phone se order karta hai, koi laptop aur mouse se, aur koi sirf keyboard se. Aaj buttons koi jawab nahi dete: pata hi nahi chalta ki hum kahan hain aur kya khatam ho gaya. **`states.css` likho** taaki har `.order` button apni haalat dikhaye. Rest wala button `base.css` me taiyaar hai; uska roop mat badlo.

| Haalat | Kya dikhta hai |
|---|---|
| mouse upar hai | background `rgb(18, 52, 94)` |
| dabaya hua hai | `2px` neeche khisakta hai |
| keyboard se pahunche | outline: `3px`, solid, `rgb(217, 93, 20)`, aur offset `3px` |
| sold out (`disabled`) | background `rgb(221, 227, 234)`, text `rgb(84, 98, 115)`, cursor `not-allowed` |

- Outline sirf keyboard ke liye hai. Mouse se click ke baad button par **koi outline nahi**.
- Sold out button grey hi rehta hai: mouse upar ho tab bhi kuch nahi badalta.
- Mouse hatne par button phir rest jaisa ho jaata hai.

Check button ko dabaye nahi rakh sakta, isliye "dabaya hua" ke liye wo bas tumhari file me rule dekhta hai. Use khud aazmao.

**Example.** Ek baar Tab dabao: Toned milk ke saath wale "Order" par orange outline aati hai. Usi button par mouse se click karo: outline nahi.
