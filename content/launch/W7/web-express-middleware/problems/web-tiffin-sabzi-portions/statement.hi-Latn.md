Customers sabzi ka extra portion maang sakte hain, aur har sabzi ki per customer limit `server.js` me likhi hai, jise badal nahi sakte:

```js
app.post("/extra/bhindi", portions({ max: 2, of: "bhindi" }), serve("bhindi"));
app.post("/extra/usal", portions({ of: "usal" }), serve("usal"));
```

Abhi `portions` sabko jaane deta hai. **`portions.js` me `portions({ max, of })` likho.** Ye ek function lautata hai jise Express route se pehle chalata hai. Har customer, jo header `X-Customer` se pehchana jaata hai, zyada se zyada `max` baar aage jaata hai.

| Request | Status | Jawab |
|---|---|---|
| `X-Customer` nahi hai, ya khaali hai | `400` | `{"error": "Which customer?"}` |
| ye customer `max` baar aage ja chuka hai | `429` | `{"error": "No more bhindi today", "max": 2}` |
| koi bhi aur | route se | route se |

- Error me isi limit ka `of` aur `max` hota hai. `max` na diya ho to wo 1 hai. `max` 0 ho to koi aage nahi jaata.
- Header sabse pehle dekha jaata hai, `max` 0 ho tab bhi.
- **`portions` ki har call apni ginti alag rakhti hai**, chahe do calls ke options ek jaise hon. Ek hi result do routes ke aage bhi lag sakta hai; tab dono ki ginti ek saath hoti hai.
- Jis request ko mana kiya, use sabzi nahi milti.

**Example.** Customer 14 teen baar `POST /extra/bhindi` bhejta hai. Do baar jawab `201` aur `{"customer": "14", "sabzi": "bhindi"}` hai, phir `429`. Customer 15 ko bhindi ab bhi milti hai, aur 14 ko usal ab bhi milta hai.
