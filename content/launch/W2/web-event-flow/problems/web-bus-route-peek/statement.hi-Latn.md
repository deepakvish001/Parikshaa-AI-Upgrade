Shivnagar me log bus ka board phone par dekhte hain, ek aankh sadak par rakh kar. Har route ke liye naya page kholna dheema kaam hai. **`script.js` likho** taaki route ke stops isi page par dikhein.

List me chaar links hain. Teen par `data-route` hai, jaise `data-route="12"`, aur wo apne chhote page par le jaate hain, `route-12.html`. Chautha, `All routes as a page`, bina `data-route` ke hai. `data.js` me object `ROUTES` har route number ke neeche ek `name` aur `stops` rakhta hai, jaise `ROUTES["12"]`. Aap sirf `script.js` badal sakte hain.

**`data-route` wale link par click ke baad**

- Page wahi rehta hai. Browser route ke apne page par nahi jaata.
- `#route-name` route ka `name` batata hai, aur `#stops` me har stop ka ek `<li>` hai, `stops` ke order me. Pichhle route ke stops hat chuke hain.
- Us link par `aria-current="true"` hai. Kisi aur link par nahi.

Aise link par `Enter` bhi yahi karta hai.

**`All routes as a page` par click** ab bhi `all-routes.html` kholta hai, jaise koi bhi link kholta.

**Example.** `21` par click karo: heading `Buses from Shivnagar` ab bhi wahin hai, `#route-name` kehta hai `Route 21: Railway Station to Hill Temple`, aur neeche do stops hain, `Railway Station` aur `Hill Temple`.
