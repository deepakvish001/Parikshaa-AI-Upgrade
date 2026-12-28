## Idea

`useState` page ki ek jagah ke liye value rakhta hai. `localStorage` ek naam ke neeche text rakhta hai. Hamara hook dono ko jodta hai, aur mushkil hissa naam hai: component wahin rehta hai aur naam badal jaata hai. Isliye state ko pata hona chahiye ki value kis key ki hai. General rule: hook ka jo parameter badal sakta hai, uske liye poochho ki har line naye wale ke saath kya karti hai.

## Kadam dar kadam

**1. Sambhal kar padho.** Kuch na rakha ho to `null` milta hai, aur kharaab text par `JSON.parse` error phenkta hai. Dono ka ant `first` hai:

```ts
const text = localStorage.getItem(key);
if (text === null) return first;
try {
  return JSON.parse(text);
} catch {
  return first;
}
```

**2. Values ko unki key se rakho.**

```ts
const [values, setValues] = useState<Record<string, T>>({});
const value = values[key] ?? load(key, first);
```

Surabhi chuni to `key` doosri hai, aur ye line usi draw me doosri value dhoondh leti hai. Effect ki zaroorat nahi, kyunki baad me kuch theek karna hi nahi hai. `??` me `0`, `false` aur `""` bach jaate hain; `||` unhe phenk deta.

**3. Value set karo.** `next` function ho to use sabse nayi value ke saath bulao aur jawab rakho:

```ts
const now = typeof next === "function" ? next(load(key, first)) : next;
localStorage.setItem(key, JSON.stringify(now));
```

Pehli call ka likha storage me aa chuka hai, isliye usi click ki doosri call wahin se aage ginti hai. Likhna bas yahin hota hai, aur kahin nahi.

**4. Jodi wapas do.** `as const` se TypeScript ise jodi samajhta hai. Naam bulane wala chunta hai, jaise `useState` me.

## Aam galtiyan

- **Sirf `useState(() => load(key))`.** Ye ek hi baar padhta hai. Surabhi chunne par bhi field me Ganga ka note rehta hai.
- **Effect jo `key` ya `value` badalne par likhta hai.** Wo gaay ko sirf dekhne par bhi chalta hai. Ek pal ke liye uske paas purani gaay ki value aur nayi gaay ki key hoti hai. Panel un keys se bhar jaata hai jo kisi ne set nahi ki.
- **`JSON.stringify(next)` jab `next` function hai.** Page sahi dikhta hai, par storage me `undefined` hai. Baad me us gaay par lauto to chaara phir 4 kg hai.
- **`try` nahi.** Kapila ko chuno, aur poora page gayab.

## Poora solution

[[code-tabs]]
