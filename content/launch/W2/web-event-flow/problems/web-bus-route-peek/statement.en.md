In Shivnagar people check the bus board on the phone, one eye on the road. Jumping up and down for every route is a nuisance. **Write `script.js`** so that the stops of a route appear in the panel beside the list.

The list has four links. Three of them have a `data-route`, such as `data-route="12"`, and lead to a closed card further down, `#route-12`. The browser opens the card and jumps to it. The fourth, `All timings in one table`, has no `data-route`. In `data.js` the object `ROUTES` holds a `name` and the `stops` under each route number, for example `ROUTES["12"]`. You can change `script.js` only.

**After a click on a link with a `data-route`**

- The page stays where it is. The browser does not follow the link, and the route's card stays closed.
- `#route-name` says the route's `name`, and `#stops` has one `<li>` for each stop, in the order of `stops`. The stops of the route before are gone.
- That link has `aria-current="true"`. No other link has it.

`Enter` on such a link does the same.

**A click on `All timings in one table`** still opens the card `#all-routes`, as before.

**Example.** Click `21`: the card `#route-21` stays closed, `#route-name` says `Route 21: Railway Station to Hill Temple`, and below it stand two stops, `Railway Station` and `Hill Temple`.
