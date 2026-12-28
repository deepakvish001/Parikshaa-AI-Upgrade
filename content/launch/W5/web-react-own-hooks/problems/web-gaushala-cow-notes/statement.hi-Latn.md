Ek gaushala har gaay ka note, tick aur chaara likh kar rakhti hai. Page taiyaar hai, par hook `useSaved` sab bhool jaata hai aur gaayon ko mila deta hai. **`useSaved` ko `use-saved.ts` me likho.** Baaki files fixed.

`const [value, setValue] = useSaved(key, first)`

- Ye `useState` jaisa hai, par value `localStorage` me `key` ke neeche rehti hai, jaise `JSON.stringify` use likhta hai. Page band karne par bhi wo rehti hai.
- `value` tab `first` hai jab key ke neeche kuch nahi, ya aisa text hai jo `JSON.parse` padh nahi sakta. Ye error nahi hai. Rakha hua `0`, `false` ya `""` asli value hai.
- **Key badal sakti hai.** Page me ek hi card hai, aur har gaay ki apni keys hain, jaise `ganga/note`. Doosri key par hook usi key ki value deta hai.
- `setValue` nayi value leta hai, ya function jise sabse nayi value milti hai aur jo agli lautata hai. Ek click ki dono calls ginti hain.
- **Sirf `setValue` likhta hai**, apni key ke neeche. Dekhne se kuch nahi badalta.

Panel **Kept in this browser** har key aur uska text dikhata hai. Type error ke saath Submit pass nahi hota.

**Example.** Page Ganga aur note `Likes jaggery` ke saath khulta hai. Surabhi chuno: note khaali hai. `Kicks` likho, Ganga par jao: `Likes jaggery`. Wapas Surabhi par: `Kicks`.
