## Idea

Page jo bhi yaad rakhta hai, uske baare me poocho: iski zaroorat kise hai? "Kaunsa card khula hai" saare cards ki baat hai, isliye wo unke upar rehti hai. Draft aur bheje hue jawab ek card ki baat hain, isliye usi card me rehte hain. Sab kuch upar le jaana zaroori nahi.

## Kadam dar kadam

**1. Board ek id rakhta hai.**

```jsx
const [openId, setOpenId] = useState(null);
```

Card tab khula hai jab `complaint.id === openId`. Nayi id aate hi purana card khud band ho jaata hai, doosron ko band karne ka koi code nahi. Khule card par dabao to board `null` set karta hai.

**2. Card apna draft rakhta hai.** Reply box page par tabhi tak hai jab tak khula hai. Wo jaata hai to uski state bhi jaati hai. Card hamesha wahin hai, isliye text ek level upar surakshit hai:

```jsx
<ReplyBox draft={draft} onDraft={setDraft} onSend={send} />
```

**3. Send teen kaam karta hai.** Text ko nayi list me jodta hai, draft ko `""` karta hai aur `onToggle()` bulata hai, jo box band karta hai. `trim()` pehle aata hai, isliye sirf spaces wahin ruk jaate hain.

**4. `Draft kept` state nahi hai.** Wo do baaton se nikalta hai jo hamare paas hain: card band hai, aur uska draft khaali nahi.

## Aam galtiyan

- **Har card me khule hone ka flag.** Cards ek doosre ko jaante nahi, aur do khule reh jaate hain.
- **Board par ek hi draft.** Jo Imran ko likha tha wo ab Rekha ke box me hai.
- **Draft box ke andar.** Har baar band hone par kho jaata hai.
- **Sirf `if (draft)` ka test.** Teen spaces bhi ek text hain.

**Ek cheez baad ke liye.** Send ke baad box chala jaata hai, aur keyboard ka focus bhi. Poori tarah taiyaar page focus ko usi card ke Reply button par lautata. Refs wala chapter dikhata hai kaise.

## Poora solution

[[code-tabs]]
