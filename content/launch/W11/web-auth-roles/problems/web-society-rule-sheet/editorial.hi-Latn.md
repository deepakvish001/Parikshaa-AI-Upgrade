## Idea

Rules ki har list me holes hote hain. Koi route jodta hai aur uska rule bhool jaata hai, ya rule galat likh deta hai. Sawaal yeh hai ki **us hole me** kya hota hai. Purana code `return true` par khatam hota tha, isliye har bhoola hua darwaza khula rehta tha, aur kisi ko pata nahi chalta tha. Ise ulta karo: jawab na hai, jab tak koi rule haan na kahe. Ab bhoola hua darwaza band hai. Jise uski zaroorat hai wo pehla person shikayat karta hai, aur galti usi din mil jaati hai. Ise deny by default kehte hain.

## Ek-ek kadam

**1. Ek hi sheet, ek baar padhi hui.** Rules data hain, isliye code unhe sirf padhta hai:

```js
const rules = JSON.parse(readFileSync("rules.json", "utf8"));
```

Office poori sheet ek nazar me padh sakta hai. Das routes me bikhre rules koi check nahi kar sakta.

**2. Kya yeh sach me sheet par hai?** JSON se bana object aise naamon par bhi jawab deta hai jo kisi ne nahi likhe: `rules["constructor"]` ek function hai. `Object.hasOwn(rules, action)` sirf sheet ke apne naam poochta hai. Entries se bani `Map` bhi yahi karti hai.

**3. Haan tak do raaste.** Rule `"public"` hai, ya wo list hai aur person ka role usme hai. `Array.isArray` bhi poocho: text par `"secretary".includes("secretary")` true hota hai, isliye galat likha rule darwaza khol deta. Jis rule ka koi matlab na nikle, uska darwaza band rehta hai.

**4. Guard.** Pehle `may`, taaki public darwaze ke liye login na chahiye ho. Na milne ke baad shabd chuno: anjaan ke liye `401`, jise hum jaante hain uske liye `403`.

## Attacker kya try karta hai

Wo page ka code padhta hai, aise addresses dhoondhta hai jinka koi button nahi, aur har ek ko call karta hai. Naye aur bhoole hue routes hi uska inaam hain. Wo ajeeb naam bhi bhejta hai, is ummeed me ki server crash ho ya haan keh de.

## Aam galtiyan

- **"Secretary sab kuch kar sakta hai"**, code me likha hua. Phir sheet sach nahi rehti, aur ek churaya hua login har darwaza khol deta hai.
- **Rules ko code me copy karna.** Sheet badalti hai, copy nahi.
- **Safety ke liye `GET /may/…` par bharosa.** Wo page ko sirf buttons chhupane me madad karta hai. Faisla guard karta hai.

Kaam par yeh sheet aksar database ki ek table hoti hai, ya `casbin` jaisa package. Asli server har inkaar ko log bhi karta hai, aur ek test saare routes se guzarta hai aur batata hai ki kinka koi rule nahi.

## Poora solution

[[code-tabs]]
