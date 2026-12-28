**Harjit Kaur, Annapurna Gas, Hoshiarpur:**

"I start the program at eight and all is well. By noon every button says **Something went wrong**, for everybody, even the plain list of who waits. Switched off and on, it is good again until about three. On a quiet Sunday it lasted all day. But on 1 December half the town came: people reading out numbers from their old book, people who had already booked. By half past nine it was dead."

**How the app should work**

- `GET /api/consumers/2417` shows a consumer; unknown: `404`.
- `POST /api/bookings` `{"no": "2417"}` books a cylinder: `201`; unknown `404`, waiting already `409`. `GET /api/bookings` lists who waits.
- `POST /api/bookings/2417/delivered` ends the wait: `200`; nothing booked: `409`.
- `GET /api/godown` gives `{"full": 46}`; `PUT` with the same body saves a count. Anything but a whole number from 0 is `400`.
- The plan with our database company allows **five clients open at once**. They must be enough all day, however many requests come, one by one or twenty at once. `GET /ops/clients` shows `{"open": …, "opened": …}`.

`driver.js` is that company's, not ours, and is fixed, like `public/style.css`. Packages: `express`, `mongodb`. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
