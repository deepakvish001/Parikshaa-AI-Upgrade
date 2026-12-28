## Idea

`wall.js` texts ko jod kar page banata hai. Browser ko ek lamba text milta hai, aur wo nahi jaan sakta ki kaunsa hissa hamne likha aur kaunsa patient ne. Patient tag likhe, to wo tag hi hai. Aur agar wo `<script>` ho, to wo **wall kholne wale har insaan** ki screen par chalta hai, uske login aur uske haq ke saath. Is chhed ko **cross-site scripting** (XSS) kehte hain.

Ilaaj characters par rok lagana nahi hai, balki unhe aise likhna hai ki HTML unhe dikhaye, unka hukm na maane. Ise **escaping** kehte hain.

## Ek-ek kadam

**1. Ek function, ek hi chakkar.**

```js
const CODES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const safe = (text) => text.replace(/[&<>"']/g, (char) => CODES[char]);
```

Har character ek hi baar dekha jaata hai. Paanch `replaceAll` likho, to `&` sabse pehle aana chahiye, warna `&lt;` ka `&` badal kar `&amp;lt;` ho jaata hai aur padhne wale ko codes dikhte hain.

**2. Har us jagah, jahan insaan ka text jaata hai.** Naam do jagah hai: heading me aur `aria-label="…"` me. Attribute ke andar khatarnaak character quote hai, kyunki wahi attribute ko khatam karta hai. Search bhoolna aasaan hai: wo kahin rakha nahi jaata, par `value="…"` me wapas aata hai, aur koi bhi kisi ko `?q=…` wala link bhej sakta hai.

**3. Link ko ek doosra niyam bhi chahiye.** `javascript:void(0)` me un paanch me se ek bhi character nahi, isliye escaping use badalti hi nahi. Par `javascript:` se shuru hone wala link click par code chalata hai. To ye likho ki kya **chalega**:

```js
URL.canParse(text) && ["http:", "https:"].includes(new URL(text).protocol)
```

`URL` address ko browser ki tarah padhta hai: capital letters ya aage ka space use dhokha nahi dete. Iske baad bhi address escape hota hai.

## Aam galtiyan

- **Sirf `<script>` hatana.** Bahut se doosre tags aur attributes bhi code chala sakte hain, aur ek seedha `<b>` bhi page tod deta hai.
- **Mana ki hui shuruaaton ki list.** `JavaScript:` aur `data:` seedhe `startsWith("javascript:")` ke paas se nikal jaate hain.
- **Rakhne se pehle escape karna.** Store me wahi ho jo likha gaya. Chitthi ya phone app ke niyam HTML se alag hain. Escape bahar jaate waqt karo.

Kaam par template engine ya React ye khud karta hai; uska kachche HTML wala darwaza (`dangerouslySetInnerHTML`) chhed ko wapas le aata hai. `Content-Security-Policy` ek achhi doosri deewar hai, aur isi chapter me aage aati hai.

## Poora solution

[[code-tabs]]
