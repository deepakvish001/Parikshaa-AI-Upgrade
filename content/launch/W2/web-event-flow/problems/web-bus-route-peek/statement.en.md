In Shivnagar people check the bus board on the phone, one eye on the road. Opening a new page for every route is slow. **Write `script.js`** so that the stops of a route appear on this page.

The list has four links. Three of them have a `data-route`, such as `data-route="12"`, and lead to a small page of their own, `route-12.html`. The fourth, `All routes as a page`, has no `data-route`. In `data.js` the object `ROUTES` holds a `name` and the `stops` under each route number, for example `ROUTES["12"]`. You can change `script.js` only.

**After a click on a link with a `data-route`**

- The page stays. The browser does not go to the route's own page.
- `#route-name` says the route's `name`, and `#stops` has one `<li>` for each stop, in the order of `stops`. The stops of the route before are gone.
- That link has `aria-current="true"`. No other link has it.

`Enter` on such a link does the same.

**A click on `All routes as a page`** still opens `all-routes.html`, as any link would.

**Example.** Click `21`: the heading `Buses from Shivnagar` is still there, `#route-name` says `Route 21: Railway Station to Hill Temple`, and below it stand two stops, `Railway Station` and `Hill Temple`.
