**Write `script.js`** so that the stops of a route appear in the panel beside the list. You can change `script.js` only.

The list has four links. Three have a `data-route`, such as `data-route="12"`, and lead to a closed card further down, `#route-12`, which the browser opens and jumps to. The fourth, `All timings in one table`, has no `data-route`. In `data.js` the object `ROUTES` holds a `name` and the `stops` under each route number, for example `ROUTES["12"]`.

**After a click on a link with `data-route`**

- The page stays where it is: the browser does not follow the link, and the card stays closed.
- `#route-name` says the route's `name`, and `#stops` has one `<li>` for each stop, in order. The previous route's stops are gone.
- That link has `aria-current="true"`. No other link has it.

`Enter` on such a link does the same.

**A click on `All timings in one table`** still opens the card `#all-routes`.

**Example.** Click `21`: the card `#route-21` stays closed, `#route-name` says `Route 21: Railway Station to Hill Temple`, and below stand two stops, `Railway Station` and `Hill Temple`.
