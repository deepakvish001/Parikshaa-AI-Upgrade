## Idea

Page ke form me do box hain, name aur phone. Uske peeche jo request hai usme kuch bhi ho sakta hai. Isliye server ko yeh nahi poochna chahiye ki "kya bheja hai?", balki yeh: "**yeh person yahan kya set kar sakta hai?**" Poori body ko record me likh dena matlab pen bhejne wale ke haath me de dena. Kaam par is hole ko mass assignment kehte hain.

Doosra hole ek copy hai. Login par session me likha role utna hi purana hai jitna wo login.

## Ek-ek kadam

**1. Kya andar aa sakta hai, uski list.** Har route ke liye allowed fields ke naam likho, aur kuch bhi save karne se pehle baaki ko mana karo:

```js
const holdsOnly = (fields, body = {}) =>
  Object.entries(body).every(([field, value]) => fields.includes(field) && isText(value));
```

Kya mana hai, uski list me hamesha ek field kam padta hai. Aaj aapko `role` yaad hai; `approved` attacker dhoondh leta hai. Agle saal ka naya field yahan pehle din se band hai.

**2. Baaki server tay karta hai.** Sign up par `role` aur `approved` haath se likhe jaate hain. Purane code me `{ role: "resident", ...fields }` safe lagta tha, par jo baad me aata hai wahi jeetta hai, aur bhejne wale ka `role` baad me aata tha.

**3. Role ka apna darwaza.** Use sirf `PUT /people/:id/role` badalta hai, uske aage `only("secretary")` khada hai, aur value list me honi chahiye. Koi bhi shabd role ban sake, to wo aaj save ho jaayega aur kal uska kuch matlab nikal sakta hai.

**4. Har request par phir se poocho.** Session me person ki id hai, aur aisa kuch nahi jo badal sakta ho:

```js
const person = findPerson(sessions.get(req.cookies.sid));
```

Ab badlaav har khule login me usi pal lagta hai, role diya jaaye tab bhi aur wapas liya jaaye tab bhi.

## Aam galtiyan

- **`{ ...person, ...req.body }`**, edit route likhne ka sabse chhota tareeka.
- **Likhne ke baad check karna.** Jawab `400` hai, aur naam phir bhi badal gaya.
- **Anjaan fields ko chupchaap chhod dena.** Yeh bhi safe hai, aur bahut servers yahi karte hain. Yahan hum mana karte hain, taaki imaandaar bhejne wale ko apni galti pata chale.

Kaam par kadam 1 ek schema karta hai, jaise `zod` ka strict object. Asli server yeh bhi likh leta hai ki kisne kisko kaunsa role diya, aur aise badlaav se pehle password dobara poochta hai. Ek sawaal yahan khula rehta hai: agar akela secretary apna role de de to?

## Poora solution

[[code-tabs]]
