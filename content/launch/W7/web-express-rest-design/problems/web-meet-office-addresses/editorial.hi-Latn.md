## Idea

Address ek **cheez** ka naam hai. Us cheez ke saath kya karna hai, ye method batata hai. Tab paanch hukm do lists ban jaate hain, aur jise `/events` pata hai wo baaki khud soch leta hai:

- `/events` ek list hai, `/events/shot-put-boys` us list ki ek cheez;
- `/events/shot-put-boys/athletes` wo list hai jo usi ek cheez ki apni hai;
- `GET` list padhta hai, `POST` usi list me jodta hai.

## Ek-ek kadam

**1. Address ke hisse.** Event ka naam pehle query me tha (`?event=…`), ab path me hai, aur Express use `req.params.id` me deta hai. List ke baare me koi farmaish ho, jaise filter, to query ab bhi sahi jagah hai. Kaun si cheez chahiye, ye batane ke liye nahi.

**2. Pehle event ke baare me poocho.** Jis event me koi athlete nahi, aur jo event hai hi nahi, register dono ke liye khaali list deta hai. Par jawab do alag hain:

| | Jawab |
|---|---|
| `/events/javelin-girls/athletes` | `200` aur `[]`: list hai, us par koi naam nahi |
| `/events/kabaddi/athletes` | `404`: aisi list hi nahi hai |

Chaar routes ko yahi sawaal poochna hai, isliye wo ek chhota function hai jo har route se pehle khada hota hai:

```js
app.get("/events/:id/athletes", knownEvent, (req, res) => { /* the event is there */ });
```

**3. Kuch naya bana.** `201` ye batata hai, aur `Location` batata hai ki wo ab kahan milega:

```js
res.status(201).location(`/events/${id}/athletes/${athlete.bib}`).json(athlete);
```

Caller ye address seedha khol sakta hai, tukde jod kar banana nahi padta.

**4. Poora address sach hona chahiye.** `/events/long-jump-girls/athletes/41` ka matlab hai "long jump me bib 41". Bib 41 hai to sahi, par shot put me hai, isliye ye address kahin nahi le jaata: `404`. `req.params.bib` text hai aur register ko number chahiye, isliye pehle `Number(...)`.

## Aam galtiyan

- **Khaali list par `404`.** Phir jo event abhi-abhi khula hai, office ke page par uske liye error dikhta hai.
- **`200` ke andar `{"error": …}`.** Program pehle status dekhta hai. Uske hisaab se sab theek hua.
- **Address ka sirf aakhri hissa dekhna**, jisse koi bhi athlete kisi bhi event ke neeche mil jaata hai.
- **`/events/:id/addAthlete`.** Hukm bas jagah badal kar baitha hai. "Jodo" to `POST` pehle hi keh raha hai.

Jab purani API ke users aapki team ke bahar ke hon, to purane address kuch samay rakhe jaate hain aur logon ko naye par bhejte hain. Yahan sirf office hi use karta hai, isliye wo turant hat gaye.

## Poora solution

[[code-tabs]]
