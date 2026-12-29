**Find why cylinders still on the desk are reported as already returned, and repair it; every other answer must stay as it is.** The desk clerk writes:

> "Mrs Pinto is closing her bakery. This morning she brought her last two cylinders, MG-2075 and MG-3310, for her deposit. I press the button, and the screen says **Already returned, see receipt 41**. They are standing in front of me! On our practice copy I gave back one of Anil Naik's, and it went through. She comes again at four."

## How the app should work

- `POST /api/connections/3127/returns` with `{"serials": ["MG-2075", "MG-3310"]}` takes cylinders back: `201` with the receipt (`no`, `serials`, `deposit`, `bills`, `paid`…).
- `deposit` is what was paid for just the cylinders brought. Open bills come off it: `bills` is the part taken off, `paid` what goes out. The rest of a bill stays `unpaid`.
- A home may bring its cylinders on different days. Each is paid for once. If one of those named came back before, the whole return is refused: `409`, and nothing changes. Someone else's cylinder is `422`, none named `400`, no such connection `404`.
- `GET /api/connections/:no` shows the account, `GET /api/receipts` the receipts and `paidOut`, their sum.

The `.json` files, the agency's books, and the page's CSS are fixed. The server listens on `process.env.PORT`.
