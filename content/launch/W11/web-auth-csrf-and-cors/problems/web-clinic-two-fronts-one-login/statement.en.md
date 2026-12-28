The clinic now has two web apps: `https://patients.clinic.example` and `https://doctors.clinic.example`. Both use this API with a **login cookie**, and both stay empty. A page that sends its cookie may read the answer only if the answer names the page's own origin and allows credentials. `*` is not enough.

**Finish `cors.js`.** `FRONTS` from `settings.js` lists our fronts.

**`forEveryPage`** (for `/hours`): always `Access-Control-Allow-Origin: *`, never `Access-Control-Allow-Credentials`.

**`forOurFronts`** (for everything else, errors and `OPTIONS` too):

| `Origin` | Headers on the answer |
|---|---|
| In `FRONTS` | `Access-Control-Allow-Origin` with that origin, `Access-Control-Allow-Credentials: true` |
| Any other, or none | Neither of the two; status and body stay the same |

`OPTIONS` works already: `204` with methods and headers. Keep that.

`cache.js` stands in front of the server and keeps copies of `/doctors` and `/hours`. It uses a copy again only if the address **and every request header named in `Vary`** are the same. So:

- every answer of `forOurFronts` has `Origin` in `Vary`;
- what stands in `Vary` already (`Accept-Language`) stays;
- a front that asks twice still gets `X-Cache: HIT`.

**Example.** The patients' app asks for `/doctors`, then the doctors' app. The second answer has `Access-Control-Allow-Origin: https://doctors.clinic.example`.

You may use `express` and `cookie-parser`. The server listens on `process.env.PORT`.
