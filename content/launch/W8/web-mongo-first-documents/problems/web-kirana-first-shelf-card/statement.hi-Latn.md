Sharma Kirana Store har saamaan ko ek kaagaz ke card par likhta hai. Dukaan band hote hi program sab bhool jaata hai; **database** nahi bhoolta. MongoDB **documents** rakhta hai, jo bilkul JavaScript ke objects jaise dikhte hain, aur ek jaise documents ek **collection** me saath rehte hain.

**`add.js` poora karo**, taaki ye command collection `products` me ek card daal de:

```
node add.js "Toor dal 1 kg" 168 24
```

`add.js` ke baad ke words hain: naam, rupaye me daam, aur kitne packet hain. Document me bilkul yahi fields hone chahiye:

| Field | Type | Yahan |
|---|---|---|
| `name` | text | `"Toor dal 1 kg"` |
| `price` | number | `168` |
| `stock` | number | `24` |
| `onShelf` | `true` ya `false` | `true`, kyunki `stock` 0 se zyada hai |

Phir wo `Added Toor dal 1 kg` print karta hai.

- Document ko apna koi number mat do. MongoDB khud ek aur field `_id` jodta hai, aur har baar uski nayi value banata hai.
- Command do baar chalao to do card jud jaate hain.
- `products` ka pehle se hona zaroori nahi. Pehla document use bana deta hai.

File database ko pehle se kholti hai aur end me band karti hai. Tumhe sirf beech ka hissa likhna hai.
