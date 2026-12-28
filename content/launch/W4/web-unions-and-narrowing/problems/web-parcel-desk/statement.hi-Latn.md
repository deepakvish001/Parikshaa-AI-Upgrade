Tapti Hostel ka gate har parcel likhta hai. Parcel shelf par hai, le liya gaya hai, ya wapas bheja gaya hai, aur teeno ki apni-apni jaankari hai. **`line.ts` me function `line` likho**, jo ek parcel ka text deta hai. Baaki files fixed hain.

Type `Parcel` `parcels.ts` me hai: pehle use kholo. Uska field `kind` batata hai ki teeno me se kaunsa hai.

| `kind` | Text |
|---|---|
| `waiting` | `Riya Shah: shelf 4` |
| `collected` | `Imran Ali: taken by Dev` |
| `returned` | `Kabir Rao: sent back, wrong room` |

- `by` tabhi hota hai jab kisi dost ne parcel liya. Uske bina text `the owner` par khatam hota hai: `Tara Bose: taken by the owner`.
- Shelf `0` asli shelf hai, desk ke neeche wali: `Joseph Lobo: shelf 0`.

**Types sahi baithne chahiye.** Jo file milti hai usme type error hai: wo har parcel se shelf maangti hai. Jab tak error hai, Submit pass nahi hota. Use `line.ts` me `any` ya `as` se mat chhupao.

**Example.** **Today** par page chaar parcels dikhata hai, `Riya Shah: shelf 4` se `Meher Gill: shelf 2` tak.
