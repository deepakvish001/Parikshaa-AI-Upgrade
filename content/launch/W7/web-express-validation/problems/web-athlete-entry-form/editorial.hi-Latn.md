## Idea

Koi jo bhi bheje, use dekhe bina kabhi save mat karo. `zod` me aap sahi entry ka **ek description** likhte ho, jise schema kehte hain, aur har body ko usse milate ho. Starter me do baatein galat thi: schema bahut dheela tha, aur galat entry par error page aa jaata tha.

## Ek-ek kadam

**1. Poora niyam schema me likho.** Sirf `z.number()` 200, -3 aur 12.5 sab le leta hai. Sirf `z.string()` khaali naam aur koi bhi category le leta hai.

```js
const Entry = z.object({
  name: z.string().min(1),
  age: z.number().int().min(8).max(18),
  category: z.enum(["run", "jump", "throw"]),
});
```

`min` aur `max` me wo number khud bhi shaamil hota hai, isliye 8 aur 18 pass hote hain. `z.enum` sirf yahi words leta hai, ek-ek letter milakar: `Run` nahi chalega. `z.number()` text ko number nahi banata, isliye `"12"` bina kisi extra kaam ke mana ho jaata hai.

**2. Poocho, throw mat karo.** `parse` ya to data deta hai ya **throw** karta hai. Yahan us error ko kisi ne nahi pakda, isliye Express ne `500` diya, yaani "server kharab hai". Par server theek hai; entry galat hai. `safeParse` galat data par kabhi throw nahi karta. Wo ek object deta hai:

```js
const sent = Entry.safeParse(req.body);
if (!sent.success) return res.status(400).json({ error: "…" });
```

`success` agar `true` hai to check ki hui entry `sent.data` me hai. `false` hai to wajah `sent.error` me hai.

**3. Save uske baad hi.** `push` check ke baad aata hai, isliye galat entry list tak pahunchti hi nahi.

**Body nahi hai?** Tab Express 5 me `req.body` `undefined` hota hai. Schema ko object chahiye, isliye `safeParse(undefined)` seedha mana kar deta hai. Agar aap haath se check kar rahe ho, to `req.body.name` padhne se pehle khud `req.body` ko dekho.

## Aam galtiyan

- **400 ke baad `return` nahi.** Function aage chalta rehta hai aur galat entry aakhir save ho hi jaati hai.
- **JSON body ke liye `z.coerce.number()`.** Ye `"12"` ko 12 bana deta hai. JSON me asli number hota hai, to wahi maango.
- **`int()` bhool jaana.** 12.5 bhi 8 aur 18 ke beech hi hai.
- **Pehle save, baad me check.** Bhejne wale ko 400 dikhta hai, par entry list me pahunch chuki hai.

`parse` bura nahi hai. Kai teams use use karti hain, aur saare routes ke liye ek hi error handler me uske error ko 400 bana deti hain.

## Poora solution

[[code-tabs]]
