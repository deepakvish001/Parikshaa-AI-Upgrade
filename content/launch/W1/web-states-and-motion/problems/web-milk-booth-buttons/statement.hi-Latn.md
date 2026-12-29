**`states.css` likho** taaki har `.order` button apni haalat dikhaye. Rest look `base.css` me tayyar; use mat badlo.

| Haalat | Kya dikhta hai |
|---|---|
| mouse upar | background `rgb(18, 52, 94)` |
| dabaya hua | `2px` neeche |
| keyboard se pahunche | outline: `3px`, solid, `rgb(217, 93, 20)`, offset `3px` |
| sold out (`disabled`) | background `rgb(221, 227, 234)`, text `rgb(84, 98, 115)`, cursor `not-allowed` |

- Outline sirf keyboard ke liye. Mouse click ke baad **koi outline nahi**.
- Sold out button grey hi: mouse upar ho tab bhi kuch na badle.
- Mouse hate to rest jaisa.

Check button dabaye nahi rakh sakta, to "dabaya hua" ke liye sirf file me rule dekhta hai. Use khud aazmao.

**Example.** Ek baar Tab: Toned milk wale "Order" par orange outline. Usi par mouse click: outline nahi.
