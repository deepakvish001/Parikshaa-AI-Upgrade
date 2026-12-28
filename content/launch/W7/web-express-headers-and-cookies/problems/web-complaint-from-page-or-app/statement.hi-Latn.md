Bhopal ki city buses ka ek hi complaint box hai, aur callers do tarah ke: hamare page par form bharne wale log, aur hamara phone app, jo JSON bhejta hai. Dono ke addresses wahi hain. **`server.js` poora karo.** Box (`complaints.js`) aur pages (`pages.js`) aap badal nahi sakte.

**`POST /complaints`**, saath me `bus` aur `text`:

- **Form** (jaisa browser bhejta hai): `303` aur `Location: /complaints/1`; browser aage us address par chala jaata hai.
- **JSON**: `201`, `Location: /complaints/1`, aur complaint.
- `bus` ya `text` nahi hai, ya sirf space hai: `400`, aur kuch rakha nahi jaata.

**`GET /complaints/:id`** wahi bhejta hai jo caller `Accept` me maangta hai:

- HTML zyada chahiye: `200` aur `complaintPage(…)`.
- JSON zyada chahiye, ya kuch bhi chalega (`*/*`): `200` aur complaint.
- Dono me se koi nahi chahiye: `406`. Aisi complaint nahi hai: hamesha `404`.

**Page me words.** `complaintPage` `bus` aur `text` ko HTML me jaisa ka taisa daal deta hai. Log kuch bhi likh sakte hain, `<script>` bhi, aur wo saade shabdon me hi dikhna chahiye. Isliye page me `&` `<` `>` `"` `'` ban jaate hain `&amp;` `&lt;` `&gt;` `&quot;` `&#39;`. JSON me words waise hi rehte hain jaise likhe gaye:

```json
{"id": 1, "bus": "SR-8", "text": "Driver didn't stop & wait"}
```

Page me: `Driver didn&#39;t stop &amp; wait`.

`400`, `404` ya `406` ki body `{"error": "..."}` hai, words aapke apne. Server `process.env.PORT` par sunta hai. Aap `express` use kar sakte hain.
