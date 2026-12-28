**Shalini Bundela, Neem Tree House, Orchha:**

"One tablet at the reception serves all guests, and we have two troubles with it.

On Saturday the Kapoors of Room 4 signed in before lunch, and at four they pressed Sign out. In the evening the tablet hung, so my helper put back the copy it had saved at noon. Up came Room 4's bill, ₹9,640, in front of Mr Mathew of Room 2! They **had** signed out.

And nobody can order food. A guest signs in, sees the name and the bill, but under 'My food orders' it says 'Please sign in', however often they do."

**How the app should work**

- `POST /stay/sign-in` `{"room": "4", "code": "7412"}`. Room 2 has the code `3096`, Room 7 `5581`. One sign-in opens the bill **and** the kitchen, and the browser carries it in one cookie, `stay`.
- `POST /stay/sign-out` (`204`) ends that sign-in for good. A copy of the tablet from before then gets `401` everywhere.
- The guest's own phone, signed in to the same room, stays signed in.
- `GET /stay/bill`, `GET /kitchen/orders` and `POST /kitchen/orders` `{"dish": "chai", "plates": 2}` (`201`) work only for a signed-in guest, and for their own room. Else `401`. `GET /kitchen/menu` is for everybody.
- What is ordered goes on the bill.

`data/` and `public/style.css` are fixed: the house's own records, and the look of the page. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
