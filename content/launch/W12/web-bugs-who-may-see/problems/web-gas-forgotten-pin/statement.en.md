Shri Verma of Annapurna Gas, Satna, sent two reports:

> Ramadhar Shukla (ST-20418) forgot his pin, got our SMS at 6:05 pm and chose a new one. At 6:20 his grandson opened **the same SMS** and set yet another pin. Shukla ji could not get into his own account!
>
> Nasreen Siddiqui got a link to our real sign-in page: `/signin?next=//annapurna-gas.example/pin`. She signed in, and landed on a stranger's page that looks like ours and asks for the pin again.

**How the app should work**

- `POST /api/pin/forgot` `{"consumer"}` always answers `202`. `GET /ops/outbox` lists the SMS sent, newest last: `{"to", "token", "text"}`.
- `POST /api/pin/reset` `{"token", "pin"}` answers `204` and ends all sign-ins of that customer. Pin not four digits: `400`, and the link stays good.
- A link works once, for 30 minutes, and only a customer's newest one. Any other: `410`. Other customers' links are not touched.
- `POST /api/signin` `{"consumer", "pin", "next"}` answers `200` and `goTo`, where the page goes next: `next` as it came if it is a path on our own site (`/?month=2026-09`), else `/`. Wrong pin: `401`.

To try: `ST-20418` pin `4186`, `ST-20733` pin `7302`. Fixed files: `sms.js` (stands in for the SMS company), `clock.js`, the style sheet.

**Find the cause and repair it; every other answer must stay as it is.**
