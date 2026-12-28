## Idea

Ab tak tumne browser ke liye React likha. Next.js me component sabse pehle **server** par chalta hai. Jo page sirf kuch dikhata hai, uske liye ye achha hai: visitor ko taiyaar HTML milta hai, aur component ka code bheja hi nahi jaata.

Par click browser me hota hai, server ka kaam khatam hone ke kaafi baad. Use sunne ke liye wahan koi hona chahiye. `"use client"` component ka code wahan bhi pahuncha deta hai.

| | Server par chalta hai | Browser me chalta hai | Click aur state |
|---|---|---|---|
| saadharan component | haan | nahi | nahi |
| `"use client"` wali file | haan, pehle HTML ke liye | haan | haan |

Doosri line dekho: client component server par **bhi** banta hai. Isiliye koi script chalne se pehle hi buttons HTML me hote hain.

## Kadam dar kadam

**1. Pehli line.** `"use client"` file me sabse upar aata hai, imports se bhi upar.

**2. State.** Ab ye seedha React hai. Page par har `CareTips` ka apna ek `open`:

```tsx
const [open, setOpen] = useState(false);
```

Page `CareTips` ko teen baar banata hai, isliye teen states hain. Har kapda apne aap khulta hai, alag se kuch nahi karna padta.

**3. Kya dikhega.** Button ka shabd aur list, dono `open` se tay hote hain.

Page me khud `"use client"` nahi hai. Wo koi click nahi sunta, isliye server par hi reh sakta hai. Browser me sirf wo chhota hissa jaata hai jise uski zaroorat hai.

## Aam galtiyan

- **`"use client"` ke bina `useState`.** Site build nahi hoti. Next.js file ka naam batata hai aur kehta hai ki `useState` sirf client component me chalta hai.
- **`let open = false`.** Click variable badal deta hai, par React ko pata nahi chalta aur wo kuch dobara nahi banata. State isi kaam ke liye hai.
- **`setOpen(true)`.** Tips khul jaate hain, par band kabhi nahi hote. Nayi value purani ki ulti honi chahiye.
- **Button ke shabd kabhi nahi badalte.** Tips khule hain aur button par ab bhi `Show` likha hai. Jo page ko sunkar chalata hai, use pata nahi chalega ki click se kya hoga.

[[code-tabs]]
