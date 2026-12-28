## Idea

Ab tak tum wahi elements badalte the jo page par pehle se the. Ab naye banaoge. Ye hamesha do kadam me hota hai: element **banao**, jo abhi kisi ko nahi dikhta, phir use page par kahin **lagao**.

## Kadam-kadam

**1. Token banao.** `document.createElement("li")` ek khaali `li` deta hai. Use baaki elements ki tarah bharo:

```js
const token = document.createElement("li");
token.className = "token";
```

Dono `span` elements bhi aise hi bante hain. `token.append(numberPart, namePart)` unhe andar rakhta hai. Token dono jodne wale functions ko chahiye, isliye ye kaam ek helper `makeToken` me hai, jo token return karta hai.

**2. Sahi jagah lagao.** `append` aakhri child ke baad jodta hai, `prepend` pehle child se pehle:

```js
queue.append(token);  // the end
queue.prepend(token); // the front
```

Do aur jagahein jaanne layak hain. `other.before(token)` use kisi bhi dhoondhe hue element ke theek pehle lagata hai, jaise token 6 ke pehle. `other.replaceWith(token)` use wahan lagata hai aur `other` ko hata deta hai.

**3. Pehle wale ko jaane do.** `queue.querySelector(".token")` pehla token dhoondhta hai, aur koi na ho to `null` deta hai. Number token nikaalne se **pehle** padho:

```js
const first = queue.querySelector(".token");
if (first === null) return;
now.textContent = `Token ${first.querySelector(".number").textContent}, please come in`;
first.remove();
```

**4. Khaali queue ka text.** Kisi ko bulane ke baad dekho ki koi token bacha hai ya nahi. Jodne ke baad ek to hota hi hai, isliye `empty.hidden = true`.

## Aam galtiyan

- **Sab tokens ke liye ek hi element.** `createElement` function ke bahar ho to `li` ek hi banta hai. Ek element ek hi jagah reh sakta hai, isliye doosra `append` naya nahi jodta, usi ko hata kar laga deta hai.
- **`queue.firstChild`.** HTML me `<ol id="queue">` ke baad ki nayi line bhi ek child hai, text ka tukda. Pehla press use hatata hai, kisi patient ko nahi. `firstElementChild` aise text ko chhod deta hai.
- **Text dikhana par kabhi na chhupana.** Tab bhari queue ke neeche "Nobody is waiting" likha rehta hai.
- **`null` ki jaanch nahi.** Patients se ek press zyada, aur script error dekar ruk jaati hai.

## Poora solution

[[code-tabs]]
