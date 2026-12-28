Shivnagar me log bus ka board phone par dekhte hain, ek aankh sadak par rakh kar. Har route ke liye upar-neeche koodna pareshani hai. **`script.js` likho** taaki route ke stops list ke paas wale panel me dikhein.

List me chaar links hain. Teen par `data-route` hai, jaise `data-route="12"`, aur wo neeche ek band card par le jaate hain, `#route-12`. Browser card kholta hai aur us par kood jaata hai. Chautha, `All timings in one table`, bina `data-route` ke hai. `data.js` me object `ROUTES` har route number ke neeche ek `name` aur `stops` rakhta hai, jaise `ROUTES["12"]`. Aap sirf `script.js` badal sakte hain.

**`data-route` wale link par click ke baad**

- Page apni jagah rehta hai. Browser link par nahi jaata, aur route ka card band rehta hai.
- `#route-name` route ka `name` batata hai, aur `#stops` me har stop ka ek `<li>` hai, `stops` ke order me. Pichhle route ke stops hat chuke hain.
- Us link par `aria-current="true"` hai. Kisi aur link par nahi.

Aise link par `Enter` bhi yahi karta hai.

**`All timings in one table` par click** ab bhi card `#all-routes` kholta hai, pehle ki tarah.

**Example.** `21` par click karo: card `#route-21` band rehta hai, `#route-name` kehta hai `Route 21: Railway Station to Hill Temple`, aur neeche do stops hain, `Railway Station` aur `Hill Temple`.
