## Idea

Badhti hui list dekhne me ek list aur ek button hai. Asal me component ko chaar cheezein yaad rakhni hain: ab tak ki rows, aakhri page jo sach me aaya, aur pages hain ya nahi, aur button abhi kya kar raha hai. Inme se do ko mila do to galti kabhi-kabhi hi dikhti hai, aur wahi sabse buri galti hoti hai.

## Kadam dar kadam

**1. Agla page us page se nikalta hai jo aakhri baar aaya.**

```tsx
const next = await donorPage(page + 1);
…
setPage(page + 1);
```

Page number jawab ke baad hi aage badhta hai. Page 2 fail ho to `page` ab bhi 1 hai, aur agla press bina kisi extra code ke phir page 2 maangta hai.

**2. Button ke liye ek shabd.** `step` ya to `"ready"` hai, ya `"waiting"`, ya `"failed"`. `more` ke shuru me wo `"waiting"` ban jaata hai, aur isse purana error bhi hat jaata hai. Naamon ko koi nahi chhoota, isliye wo page par rehte hain.

**3. Sirf naye logon ko jodo.**

```tsx
const fresh = next.donors.filter((donor) => !donors.some((old) => old.id === donor.id));
```

Server roll ko waise kaat-ta hai jaisa wo abhi hai. Ek naye gift ke baad jo page 1 ke ant me tha, wo page 2 ke shuru me aa jaata hai. Koi kaun hai, ye `id` batati hai. Naam nahi batata: Meera Nair naam ke do log hain.

**4. Padhne wale ko saath le chalo.** Effect focus ko pehli nayi row par rakhta hai, jisme `tabIndex={-1}` hai: code use focus kar sakta hai, Tab key wahan nahi rukti. Keyboard ya screen reader wala insaan theek wahin se aage padhta hai jahan naye naam shuru hote hain. Jab aakhri page button hata deta hai, tab bhi focus isi se bachta hai.

## Aam galtiyan

- **Jawab se pehle page badha dena.** Phir fail hua page chhoot jaata hai, aur chaar log gayab rehte hain.
- **Rows ki ginti se page nikaalna.** Dohrayi hui row chhodne ke baad `donors.length / 4` poora number nahi rehta, aur wahi page phir aata hai.
- **Wait ke waqt koi rok nahi.** Do tez press do baar maangte hain. Ya to pehle hi return karo, ya `disabled` lagao.
- **Loading ke waqt list khaali kar dena.** Page uchhalta hai aur padhne wala apni jagah kho deta hai.

## Jaanne layak

Kai servers page number ki jagah "id 207 ke baad wale do" lete hain. Phir naye gifts kuch nahi khiskate, aur koi row do baar nahi aati.

## Poora solution

[[code-tabs]]
