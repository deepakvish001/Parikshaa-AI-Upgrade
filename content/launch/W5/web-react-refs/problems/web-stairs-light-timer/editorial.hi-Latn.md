## Idea

Ye component teen cheezein yaad rakhta hai. Light jal rahi hai kya, aur kitne presses hue? Dono page par dikhte hain, isliye dono state hain. Teesri cheez wo number hai jo `setTimeout` lautata hai. Samay rokne ke liye wo chahiye, aur use koi kabhi dekhta nahi. Jo value yaad rakhni hai par kuch draw nahi karti, uski jagah ref me hai.

## Kadam dar kadam

**1. Jo dikhta hai uske liye state, number ke liye ref.**

```jsx
const [lit, setLit] = useState(false);
const [presses, setPresses] = useState(0);
const timer = useRef(null);
```

**2. Switch pehle purana samay khatam karta hai.** Phir naya shuru karke uska number rakhta hai:

```jsx
clearTimeout(timer.current);
timer.current = setTimeout(() => setLit(false), LIGHT_TIME);
```

Pehle press par abhi koi number nahi hai. `clearTimeout(null)` kuch nahi karta, isliye `if` ki zaroorat nahi.

**3. Keep on** bhi samay rokta hai aur naya shuru nahi karta. Pehli line ke bina purana press light ko phir bhi bujha deta.

**4. Do floors, do refs.** Page ke har `StairLight` ki apni state aur apna ref hai. Kuch baantna ya alag pehchanna nahi padta.

## Kuch aur kyun nahi?

- **Component ke andar `let timer`.** `setLit(true)` component ko phir se draw karta hai, yaani function phir se chalta hai, naye khaali `timer` ke saath. Agle press ke paas rokne ko kuch nahi hota.
- **Component ke bahar `let timer`.** Ye draw ke baad bachta hai, par dono floors ke liye ek hi hai. Upar ka press neeche ka samay rok deta hai, aur wo light kabhi nahi bujhti.
- **Presses ref me.** `presses.current += 1` number badalta hai par kuch draw nahi karta. Light pehle se jal rahi ho to `setLit(true)` bhi kuch nahi badalta, isliye page par purani ginti rehti hai.
- **Number state me.** Chalta hai, par aisa draw mangta hai jisme kuch naya nahi dikhta.

Ek sawaal faisla kar deta hai: kya is value ke badalne par page alag dikhta hai? Haan: state. Nahi: ref.

## Poora solution

[[code-tabs]]
