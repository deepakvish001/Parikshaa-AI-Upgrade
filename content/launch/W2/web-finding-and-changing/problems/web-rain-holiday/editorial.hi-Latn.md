## Idea

`querySelector` ek element deta hai, pehla jo fit ho. Yahan tumhe **sab** chahiye. Uski behen `querySelectorAll` fit hone wale har element ki list deti hai, aur list par chalna tumhe pehle se aata hai.

## Kadam-kadam

**1. Sabko dhoondho.**

```js
const statuses = document.querySelectorAll(".status");
```

Dot ka matlab hai "is class wala". Monday ko list me 6 elements hain, Saturday ko wo khaali hai. Wo kabhi `null` nahi hoti.

**2. Ek-ek karke badlo.** List ka apna koi text nahi hota. Uske har element ka hota hai:

```js
for (const status of statuses) {
  status.textContent = "Holiday";
}
```

Khaali list par loop bas kuch nahi karta, isliye bina class wale din ke liye alag `if` nahi chahiye.

**3. Batao kitne the.** Array ki tarah list ko bhi apni `length` pata hoti hai:

```js
off.textContent = `Classes off: ${statuses.length}`;
```

Number usi list se aata hai jis par tum abhi chale, isliye line aur table alag baat nahi keh sakte.

**4. Sahi waqt par dekho.** List tab banti hai jab tum maangte ho, aur baad me na badhti hai na badalti hai. Doosra din chunne par purani rows chali jaati hain aur nayi aa jaati hain. Isliye har baar function ke **andar** maango, jab wo bulaya jaaye.

## Aam galtiyan

- **`All` ke bina `querySelector`.** Din ki sirf pehli class ko chhutti milti hai.
- **`statuses.textContent = "Holiday"`.** Ye text list par lagta hai, elements par nahi. Koi error nahi aata, aur page par kuch nahi badalta.
- **Haath se 6 likhna.** Tuesday ko 4 classes hain. 6 tak ka loop paanchva element maangta hai jo hai hi nahi, aur error dekar ruk jaata hai.
- **List ek hi baar, file ke upar banana.** Monday ke liye wo sahi hai. Tuesday ko bhi usme Monday ke elements hote hain, jo ab page par nahi hain.

## Poora solution

[[code-tabs]]
