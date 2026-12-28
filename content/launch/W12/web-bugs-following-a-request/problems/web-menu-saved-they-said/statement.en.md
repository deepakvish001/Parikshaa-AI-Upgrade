> **From: Shabnam, menu desk, Annapurna Caterers**
>
> On Saturday I put two dishes on the menu. First Kesar Phirni, a sweet, with ₹0, because we had not settled the rate. The page said "Saved: Kesar Phirni, ₹0 a plate" and emptied the form. Then Paneer Tikka for ₹110, and it said Saved again. On Sunday there was no Phirni on the menu, and Paneer Tikka stood there with the old ₹95. If I may not do something, tell me so! Changing a rate is no better: I typed 0 for Dal Makhani, "Saved", and it is still ₹70. Dishes with a proper rate do get saved.
>
> **And from Raju, kitchen:** my tablet sends dishes to the same address and goes by the status alone. It ticked a Phirni for ₹0 too. For Paneer Tikka it did not.

**Find out why and repair it.**

How it should work:

| Request | Answer |
|---|---|
| `POST /api/menu` with `{"dish": "Kesar Phirni", "kind": "Sweet", "rate": 55}` | `201` and `{"id": 6, "dish": "Kesar Phirni", "kind": "Sweet", "rate": 55}` |
| … with something missing or wrong | `400`, for a rate `{"error": "The rate is a whole number from 1 to 2000"}` |
| … with a dish that is there already | `409` and `{"error": "Paneer Tikka is on the menu already"}` |
| `PATCH /api/menu/:id` with `{"rate": 75}` | `200` and the dish; `400` as above; `404` if there is no such dish |
| `GET /api/menu` | `200` and the list |

On the page:

- Saved: the green line (`role="status"`) says `Saved: Kesar Phirni, ₹55 a plate`, and the form is emptied.
- Refused: the red line (`role="alert"`) says the server's `error`, word for word, and what was typed stays.
- Only one of the two lines has a text at a time.

The words of the refusals are right as they are. The server listens on `process.env.PORT` and uses `express`.
