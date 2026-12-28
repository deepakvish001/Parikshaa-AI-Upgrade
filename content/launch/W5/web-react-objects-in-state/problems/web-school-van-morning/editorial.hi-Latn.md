## Idea

Har bachche ke baare me ek hi sawaal hai: van me hai ya nahi? Ids ka ek `Set` iska jawab deta hai. Har id usme ek hi baar rehti hai, aur use yaad rehta hai ki kaun kis order me aaya. Seats ko yahi order chahiye. Page ka baaki sab isi se nikal aata hai.

Iske saath ek niyam hai. React dekhta hai ki tumne use doosra `Set` diya ya nahi. Purane me hi jodkar wahi wapas doge to `Set` wahi hai, aur kuch draw nahi hota.

## Kadam dar kadam

**1. State wahi set hai.**

```jsx
const [inVan, setInVan] = useState(new Set());
```

**2. Copy banao, copy badlo, copy set karo.**

```jsx
const next = new Set(inVan);
if (next.has(child.id)) next.delete(child.id);
else next.add(child.id);
setInVan(next);
```

Jo id nikaalkar phir jodi jaati hai wo aakhir me aati hai, jaisa page ko chahiye.

**3. Poora stop ek baar me.**

```jsx
setInVan(new Set([...inVan, ...stop.children.map((child) => child.id)]));
```

Jo andar hain wo pehle aate hain, isliye unki jagah wahi rehti hai. Do baar aayi id ek hi baar rakhi jaati hai.

**4. Dono lists nikaalo.** Seats set ke order me hain, baaki bachche page ke order me:

```jsx
const seated = [...inVan].map((id) => children.find((child) => child.id === id));
const missing = children.filter((child) => !inVan.has(child.id));
```

## Aam galtiyan

- **`inVan.add(child.id)` aur phir `setInVan(inVan)`.** Set wahi, page naya nahi. Lagta hai tap kho gaya.
- **Loop me `setInVan`.** Har chakkar is draw ke `inVan` se shuru hota hai, pichhle chakkar se nahi. Stop ka sirf aakhri bachcha andar aata hai.
- **Poore stop ka button har bachche ko ulta kar de.** Khaali van me sahi dikhta hai. Meher pehle se andar ho to use bahar kar deta hai.
- **Seats `children.filter` se banana.** Naam sahi hain, par page ke order me, chadhne ke order me nahi.

## Poora solution

[[code-tabs]]
