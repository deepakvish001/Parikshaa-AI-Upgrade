When a report is ready, the lab sends our server a signed message, and our server fetches the file. Two things are wrong. The shared secret stands in the code, and that code has reached a stranger. And the server fetches from **any** address, even from the medicine cabinet in our own building. **Repair `signature.js` and `report-file.js`.**

```json
{"id": "m-1", "patient": "Asha", "url": "https://files.lab.example/r/blood.txt"}
```

**`isFromLab(rawBody, signature)`** says `true` or `false`; `false` gives `401`.

- The signature is the HMAC-SHA256, in hex, of the body **exactly as it came**.
- The secrets are in `process.env.LAB_SECRETS`, separated by commas. Each of them counts, and no other. Spaces around them and empty places count for nothing.
- No secret stands in the code or in the log.

**`fetchReport(address)`** gives the text, or throws an error from `errors.js`:

| Case | Error | Answer |
|---|---|---|
| Not `https`, a host that is not in `process.env.LAB_HOSTS` (also with commas), a name or password in it, another port, no address at all | `BadAddress` | `422` |
| `get` fails, or gives neither `200` nor a redirect with `location` | `LabFault` | `502` |

`get(url)` from `network.js` follows no redirect. You follow at most 3; a fourth is a `LabFault`. `location` may be short, like `/r/blood.txt`. The rules for addresses hold for **every** step, and a bad address is never asked.

`/bench/...` is only for this exercise: it signs, and shows what was asked and kept.
