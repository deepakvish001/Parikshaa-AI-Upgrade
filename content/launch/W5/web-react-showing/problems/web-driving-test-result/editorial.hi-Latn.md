## Idea

Component ek function hai, aur function pehle hi return kar sakta hai. Khaas cases ko pehle nipta do, har ek ke liye ek `if`. Neeche jo bachta hai wo aam case hai, aur usme aur sawaal nahi poochhne padte.

## Kadam dar kadam

**1. Koi nahi.** Ye sabse pehle aata hai, `candidate` se kuch bhi padhne se pehle:

```jsx
if (!candidate) return null;
```

`null` ka matlab hai: kuch mat banao. Tray khaali rehti hai. Agli line se hume pata hai ki koi insaan hai.

**2. Insaan aaya nahi.** Ye slip chhoti hai, isliye iska apna `return` hai:

```jsx
if (!candidate.came) {
  return (
    <article className="slip">
      <h2 className="name">{candidate.name}</h2>
      <p className="result">Absent</p>
    </article>
  );
}
```

**3. Insaan aaya.** Marks hum sirf yahan dekhte hain:

```jsx
<p className="result">{candidate.marks >= 12 ? "Passed" : "Failed"}</p>
```

Tum ek hi `return` me `? :` aur `&&` bhi likh sakte ho. Chalta hai, par padhne wale ko teen cases ek saath dimaag me rakhne padte hain. Pehle return karne se har slip alag se padhi jaati hai.

## Aam galtiyan

- **Poochhne se pehle padhna.** Pehli line me `const { name } = candidate;` ho to neeche ki jaanch der se aati hai. `null` ka koi name nahi hota, component error par ruk jaata hai, aur React poora page hata deta hai.
- **Khaali slip matlab kuch nahi, aisa nahi hai.** `return <article className="slip" />` tray me ek safed kaagaz chhod deta hai. Kuch nahi chahiye to `null` return karo.
- **Absent ke liye `!candidate.marks`.** Marks na hona aur 0 marks, dono false gine jaate hain. Meena aayi thi aur use 0 mile, par uski slip par `Absent` aata. Is sawaal ke liye object me `came` hai.
- **Pass ke liye `> 12`.** Harpreet ke theek 12 marks hain, aur 12 par pass hai. "Ya zyada" matlab `>=`.

## Poora solution

[[code-tabs]]
