## Handler kisi bhi cheez se jawab de sakta hai

JSON bas sabse aam case hai. `Response` ek text (ya bytes) aur headers leta hai, aur headers batate hain ki wo kya hai:

```ts
return new Response(sheet, {
  headers: {
    "content-type": "text/csv; charset=utf-8",
    "content-disposition": `attachment; filename="${slug}-roll.csv"`,
  },
});
```

- **`content-type`** batata hai ki text kya hai. Charset uska hissa hai: wo na ho to kuch programs andaaza lagate hain, aur Zoë ka `ë` do ajeeb signs ban jaata hai.
- **`content-disposition: attachment`** batata hai ki uske saath kya karna hai: dikhao mat, rakh lo. File ka naam saath aata hai. Tab teen treks wale leader ko teen files milti hain jinhe alag pehchaana ja sakta hai.

Ye un cheezon me se ek hai jo page nahi kar sakta. Page hamesha HTML se jawab deta hai. Files, pictures, calendars aur feeds ke liye handler chahiye.

## CSV me ek hi mushkil hai

Comma value ko khatam karta hai. To us village ka kya jiske naam me comma hai? Value double quotes me jaati hai. Aur aisi value ke andar ka quote do baar likha jaata hai, taaki use ant na samjha jaaye.

```ts
const cell = (value: string) => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);
```

Ek value ke liye ek function, aur baaki do `join` hain. Ye line breaks bhi dekhta hai, kyunki do lines wala note warna do rows bana deta.

Seedhe text ke saath `replaceAll` har quote badalta hai. `replace` sirf pehla badalta, aur ye tab tak pata nahi chalta jab tak kisi ke note me do quotes na hon.

## Headers likhne se pehle jaancho

404 function se us se pehle nikal jaata hai jab file ka koi header likha jaaye. Warna galat address ek aisi file download karwata jisme error message hota.

## Jaan lo

Aise link ke liye seedha `<a href>` sahi hai. `<Link>` kisi page par jaane ki koshish karta hai, aur yahan koi page nahi.

Sheet spreadsheet me jaati ho aur ajnabi usme likh sakte hon, to `=` se shuru hone wali values par nazar rakho: kuch programs unhe formula samajhkar chala dete hain.

[[code-tabs]]
