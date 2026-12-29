**`script.js` likho** taaki route ke stops list ke paas wale panel me dikhen. Sirf `script.js` badal sakte ho.

List me chaar links. Teen par `data-route`, jaise `data-route="12"`, jo neeche ke band card `#route-12` par le jaate hain, browser use kholta aur wahan koodta hai. Chautha `All timings in one table` bina `data-route`. `data.js` me `ROUTES` har route number ka `name` aur `stops` rakhta hai, jaise `ROUTES["12"]`.

**`data-route` link par click ke baad**

- Page wahin rahe: browser link follow na kare, card band rahe.
- `#route-name` me route ka `name`, `#stops` me har stop ka `<li>`, order me. Pichhle stops hat gaye.
- Us link par `aria-current="true"`. Kisi aur par nahi.

`Enter` bhi yahi kare.

**`All timings in one table` par click** ab bhi card `#all-routes` khole.

**Example.** `21` click: `#route-21` band, `#route-name` `Route 21: Railway Station to Hill Temple`, neeche do stops `Railway Station` aur `Hill Temple`.
