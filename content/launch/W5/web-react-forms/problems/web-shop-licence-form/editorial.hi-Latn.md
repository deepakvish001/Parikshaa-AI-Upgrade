## Idea

Form paanch pages jaisa dikhta hai, par yaad rakhne ka kaam ek hi component ka hai. Do sawaal sab saaf kar dete hain. Insaan ne kya likha? Ye tab tak rehta hai jab tak form hai. Hum kahan hain? Ye har step ke saath badalta hai. Dono ko alag rakho, to Back kabhi koi value nahi kho sakta, kyunki wo values ko chhoota hi nahi.

## Kadam dar kadam

**1. Saari values ek object me, steps ke upar.** `noValues` `steps.js` se banta hai, har field ke liye khaali text.

```jsx
const [values, setValues] = useState(noValues);
```

**2. Hum kahan hain, wo doosre me.**

```jsx
const [at, setAt] = useState({ place: 0, tried: false, reviewed: false });
```

`tried` batata hai ki is step me Next dab chuka hai. `reviewed` batata hai ki review ek baar khul chuka hai. Uske baad step sirf Change button se khulta hai, isliye Next hamesha review par lautata hai aur Back nahi dikhta.

**3. Har move ke liye ek hi darwaza.** Next, Back, Change aur Send, sab `go` ko bulate hain.

```jsx
flushSync(() => setAt({ place, tried: false, reviewed: at.reviewed || place === REVIEW }));
heading.current.focus();
```

Aam taur par React tumhare handler ke khatam hone ke baad page banata hai. `flushSync` turant banata hai, isliye nayi heading focus ke liye maujood hai.

**4. Errors nikaale jaate hain, rakhe nahi jaate.**

```jsx
error={at.tried ? field.problem(values[field.name]) : ""}
```

Value sahi hote hi error khud chala jaata hai.

**5. Next hi form ka submit hai.** Tab Enter bhi chalta hai. Back par `type="button"` hai, isliye wo kuch nahi bhejta.

## Aam galtiyan

- **Har step apna text khud rakhe.** Aage badhte hi step page se hat jaata hai, aur uski state bhi. Back khaali fields dikhata hai.
- **`tried` ko wapas na karna.** Step 2 khulte hi errors se bhara hai, jabki insaan ne ek letter bhi nahi likha.
- **Bina type ka Back.** Form me wo submit button hai. Wo pehle khada ho to field me Enter usi ko dabata hai, aur insaan peeche chala jaata hai.
- **Change aage chalta jaaye.** Step 1 me ek letter theek karne ke liye insaan ko steps 2 aur 3 se phir guzarna padta hai.

## Poora solution

[[code-tabs]]
