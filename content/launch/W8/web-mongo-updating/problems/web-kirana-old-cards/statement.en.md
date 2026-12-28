Years ago Sharma aunty counted packets in dozens. Imran now counts single pieces, so the collection `products` holds two kinds of cards:

```
old: { name: "Agarbatti", price: 15, qty: 3, note: "ask Verma ji" }
new: { name: "Match box", price: 2, stock: 40 }
```

**Write `tidy.js`**, so that `node tidy.js` brings every old card into the new form. The card above becomes:

```
{ name: "Agarbatti", price: 15, stock: 36, tidiedAt: <now> }
```

- An **old card** is one that has the field `qty`, the number of dozens. It can be 0, or 2.5.
- `stock` is the same amount in single pieces: 12 for each dozen. The field `qty` is gone.
- The field `note` is gone too, not just empty. Some old cards never had one.
- `tidiedAt` holds the date and time of this run, as a date and not as text.
- All other fields stay as they were.

**Every other card is a new card, and nothing in it may change**: it keeps its `stock` and its `note`, and it gets no `tidiedAt`.

At the end the program prints how many cards it brought into the new form, here `Tidied 1`. Imran may well run it again next week. Cards that are done stay as they are then, and with no old card left it prints `Tidied 0`.

You may talk to the database more than once. The file already opens it and closes it.
