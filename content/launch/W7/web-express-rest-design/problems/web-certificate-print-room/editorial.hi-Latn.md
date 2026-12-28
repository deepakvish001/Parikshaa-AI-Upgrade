## Idea

Jawab utna hi vaada kare jitna server ko pata hai. `200` ya `201` kehta hai "ho gaya". Kaam baad me hona hai to sachcha status **`202 Accepted`** hai: "request le li hai, kaam abhi hua nahi". Par phir caller ko koi jagah chahiye jahan wo pooch sake ki kaam kahan tak pahuncha. Isliye intezaar karta kaam khud ek cheez ban jaata hai, apne address ke saath. Yahan wo ek **print** hai, aur `Location` batata hai ki wo kahan hai.

## Ek-ek kadam

**1. Order lo.** `addPrint` turant laut aata hai, kaagaz nikalne se bahut pehle:

```js
res.status(202).location(`/prints/${print.id}`).json(toAnswer(print));
```

**2. Haal batao.** `GET /prints/:id` teeno haalat me `200` deta hai, fail hue print ke liye bhi. Sawaal tha "print 3 ka kya haal hai?", aur uska jawab theek se mil gaya. Buri khabar `status` me likhi hai.

**3. Record ko apni bhasha me lao.** Printer `state`, `certificateId` aur `problem` bolta hai, hamari API `status`, `certificate` aur `reason`. Ek hi function `toAnswer` dono routes ke liye ye karta hai, isliye dono kabhi alag nahi bolenge. Link me `certificateId` lagta hai, print ka number nahi: ek bhi print fail hua to dono number alag ho jaate hain.

**4. Galat method.** Address hamara jaana hua hai, bas method wahan ka nahi. Ye "nahi mila" nahi, `405` hai, aur header `Allow` ko batana hota hai ki wahan kya chalta hai. `app.route(...)` ek address ke saare methods saath rakhta hai, aur uske ant ka `.all(...)` bacha hua sab kuch paata hai:

```js
app.route("/prints").post(takeOrder).all(only("POST"));
```

`HEAD` ka jawab Express khud `GET` wale route se de deta hai. Isliye jahan `GET` chalta hai, wahan `Allow` me `HEAD` bhi likha jaata hai.

**5. Anjaan address.** Saare routes ke baad ek `app.use` `404` deta hai. Ye sabse aakhir me ho, warna sabka jawab yahi de dega.

## Aam galtiyan

- **Kaagaz nikalne tak `POST` ko roke rakhna.** Phone par line pehle toot jaati hai, aur coach order dobara bhej deta hai.
- **Fail hue print par `404` ya `500`.** Print maujood hai, aur aapka server bhi theek hai.
- **Poori API ke liye ek hi `Allow`.** Ye address ka hota hai. `/prints` par usme `GET` nahi aana chahiye.
- **App ke aakhri handler me `405`.** Phir jo address kabhi tha hi nahi, use bhi doosra method aazmaane ko kaha jaata hai.

Kaam par ye queue aksar BullMQ jaise tool me ya database ki table me rakhi jaati hai, taaki restart par kuch na khoye. Caller ko tab bhi bas itna dikhta hai: `202`, ek address aur ek status.

## Poora solution

[[code-tabs]]
