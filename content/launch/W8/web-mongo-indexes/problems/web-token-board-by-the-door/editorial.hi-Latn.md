## Idea

Aam taur par index sirf raasta dikhata hai: database wahan entry dhoondhta hai, phir document nikaalta hai. Par entry me khud values hoti hain. Agar sawaal ko aur kuch nahi chahiye, to database **sirf index se** jawab deta hai aur document kabhi nahi kholta. Ise **covered query** kehte hain.

Yahan isse bahut faayda hai: ek job me notes ke hazaar akshar hain, board ko do chhoti values chahiye, aur wo har 5 second me poochta hai.

## Ek-ek kadam

**1. Har field likho jise sawaal chhuta hai.**

| Kis liye | Field |
|---|---|
| chunna | `status` |
| order | `token` |
| dikhana | `shelf` (aur `token`) |

Ye sab index me honi chahiye.

**2. Unhe order me rakho.** Pehle `status`, taaki ready jobs saath me hon. Phir `token`, taaki wo board ke order me lage hon. `shelf` aakhir me: wo na chunti hai na order deti hai, bas saath chalti hai.

**3. Usse zyada mat maango.** Mana na karo to MongoDB har jawab me `_id` jod deta hai. Wo is index me nahi hai, isliye ek bhoola hua `_id: 0` baarah ke baarah jobs khulwa deta hai:

```js
{ projection: { _id: 0, token: 1, shelf: 1 } }
```

**4. Order aur limit sawaal me hi.** Entries pehle se sorted hain, isliye database pehli baarah leta hai aur ruk jaata hai. Program me sort karne ke liye pehle saare ready jobs chahiye.

`explain` me ye turant dikhta hai: `totalDocsExamined` 0 hai, aur `IXSCAN` ke upar koi `FETCH` nahi hai. Asli MongoDB inhi steps wale `aggregate` ka jawab bhi aise de sakta hai.

## Kab nahi

- **Jawab me bahut fields hain.** Har field index ko bada karti hai, aur index memory me aana chahiye. Un chhote jawabon ko cover karo jo baar-baar maange jaate hain.
- **Dikhne wali field baar-baar badalti hai.** Tab har badlaav index me bhi likha jaata hai. Shelf ek job me ek-do baar badalti hai, isliye yahan sasta hai.
- **Field me list hai.** List par index me har element ki ek entry hoti hai, aur aisi field index se wapas nahi di ja sakti.

## Aam galtiyan

- **`_id` ko program me hatana.** Tab tak job nikaala ja chuka hota hai.
- **Saari fields, galat order.** `{ status, shelf, token }` bhi sawaal ko cover karta hai, par har baar saare ready jobs sort karta hai.
- **Jawab ko variable me rakhna.** Phir har badlaav par kisi ko use phenkna padta hai, aur do servers ke saath ye aasaan nahi.

## Poora solution

[[code-tabs]]
