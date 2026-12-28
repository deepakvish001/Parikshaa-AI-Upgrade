**Farida Khan, consumer 40218, wrote to Annapurna Gas, Rewa:**

"On Sunday I opened my October bill, 7031, on your page. The number of the bill stands in the address at the top, so I typed it myself to go back to it, and wrote **7013** by mistake. Up came the bill of Mahesh Tiwari from number 16: his name, his address, three cylinders, ₹2,568. I expected to be told that there is no such bill. If I can read his, who is reading mine?"

**How the app should work**

- `POST /api/sign-in` `{"number": "40218", "pin": "6241"}`. The neighbour is `40281`, pin `3907`. Anita from the office is `90001`, pin `8080`. The number is what tells people apart: two consumers can have one name.
- `GET /api/bills` lists your bills, `GET /api/bills/7031` is one bill, `GET /api/bills/7031/receipt` its receipt as text (`409` while it is not paid).
- A bill that is not yours answers exactly as a bill that does not exist: `404` and `{"error": "No such bill"}`.
- The office (`"role": "staff"`) sees every bill and every receipt.
- Without a sign-in, all of these answer `401`.

`data/` and `public/style.css` are fixed: the agency's own records, and the look of the page. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
