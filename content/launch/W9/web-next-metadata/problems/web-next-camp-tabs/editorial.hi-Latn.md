## Tags ki jagah ek object

Seedhi HTML me page ka naam `<head>` ke andar `<title>` me hota hai. App Router me koi page `<head>` nahi likhta. Page ya layout `metadata` export karta hai, aur Next.js usse tags banata hai: `title` se `<title>`, aur `description` se `<meta name="description">`. Link par jaane se page load na ho tab bhi wo inhe badal deta hai.

## Bahar se andar

Next.js root layout se shuru karke page tak neeche jaata hai. Har kadam apne fields pehle walon ke upar rakhta hai. Isliye layout me wo hota hai jo poori site ke liye sach hai, aur page sirf wo likhta hai jo alag hai. `/after` ka title apna hai aur description layout ka. Jo field likha hai par khaali hai, wo diya hua maana jaata hai: `description: ""` layout ka text hata deta hai.

[[code-tabs]]

## Kahan chupchaap galti hoti hai

- `metaData` ya `Metadata` bas ek aur constant hai. Next.js theek wahi naam dhoondhta hai aur shikayat nahi karta.
- `metadata` sirf server components me chalta hai. Jo page `"use client"` se shuru hota hai aur ise export karta hai, wo build nahi hota.

Achha title thode shabdon me batata hai ki ye page kis baare me hai. Log use tab me, history me, bookmarks me aur search me dekhte hain.
