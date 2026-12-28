Meet ki results sheets ek purane scanner se line-line karke aati hain aur CSV bankar jaati hain. Scanner atak jaaye to district office ko aisi cheez milti hai jo na sheet hai, na error. **`server.js` me route aur error handler dobara likho.** `sheets.js` aur `office.js` aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

`openSheet(event)` ek baar me ek line deta hai. Har line aate hi bhejo; pehle poori sheet jama mat karo.

**`GET /results/:event`**

| Kya hua | Jawab |
|---|---|
| sab theek | `200`, `text/csv`, saari lines |
| pehli line se pehle atka | `500`, `application/json`, `{"error": "The sheet could not be made"}` |
| baad me atka | ab tak ki lines, phir connection kat jaaye: na sahi ant, na peeche kuch chipka hua |
| caller beech me connection kaat de | padhna band karo, taaki sheet band ho jaaye |

- Har baar atakne par error ka message log me jaata hai.
- Pehla jawab shuru hone ke baad doosre ki koshish kabhi nahi: log me `ERR_HTTP_HEADERS_SENT` na ho.
- Server chalta rehta hai, ek saath kai sheets ke saath bhi.

**Example.** `office.js` office ban jaata hai. `POST /office/pull` ko `{"event": "hurdles"}` do, to wo wahi sheet mangata hai aur batata hai ki kya pahuncha. Wahan scanner paanch rows ke baad atakta hai:

```json
{"status": 200, "arrived": "broken", "rows": 5, "onlySheet": true, "sheetClosed": true}
```

`"leaveAfter": 4` do, to office chaar rows ke baad khud connection kaat deta hai.
