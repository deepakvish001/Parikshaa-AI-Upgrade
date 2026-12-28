Customers lunch ke saath sabzi ka ek extra portion maang sakte hain. Kal ek hi insaan ne bhindi ke nau le liye, aur baaki logon ko ek bhi nahi mila. Ab har sabzi ki limit hai, jo `server.js` me likhi hai. Use aap badal nahi sakte:

```js
app.post("/extra/bhindi", portions({ max: 2, of: "bhindi" }), serve("bhindi"));
app.post("/extra/usal", portions({ of: "usal" }), serve("usal"));
```

Par `portions` sabko jaane deta hai. **`portions.js` me `portions({ max, of })` likho.** Wo ek function return karta hai jise Express route se pehle chalata hai. Har customer, jise header `X-Customer` se pehchante hain, zyada se zyada `max` baar aage jaata hai.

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
