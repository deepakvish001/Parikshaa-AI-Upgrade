## Idea

Web ke har page ka frame ek jaisa hota hai. Wo chhota hai, aur tum use sainkdon baar likhoge ya paste karoge, isliye jaan lo ki kaunsi line kis kaam ki hai.

## Kadam-kadam

**1. Bahar.** `<!doctype html>` tag nahi, browser ke liye ek sandesh hai. Uske bina browser samajhta hai ki file 1990s ki hai aur use purane niyamon se banata hai. Phir `<html lang="en">` khulta hai aur baaki sab kuch uske andar aata hai.

**2. Head.** Page ke baare me chaar lines:

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rafiq Tailors, Jhansi</title>
<link rel="stylesheet" href="style.css">
```

- `charset` batata hai ki file me akshar kaise save hue hain. Uske bina `₹` ajeeb nishaan ban sakta hai. Wo sabse pehle aata hai, taaki browser koi shabd padhne se pehle use jaan le.
- `viewport` phone ke liye hai. Uske bina phone khud ko chaudi screen samajhta hai aur poore page ko chhota kar deta hai.
- `title` tab ko naam deta hai.
- `link` file ko `style.css` se jodta hai. `rel` batata hai ki wo file kya hai, `href` batata hai ki wo kahan hai.

**3. Body.** Cheezein sirf yahin se dikhti hain: ek heading, do paragraph.

## Aam galtiyan

- **Doctype nahi.** Aaj page theek dikhta hai. Mushkil baad me aati hai, jab koi style ajeeb kaam karti hai aur wajah nahi milti.
- **Viewport nahi.** Laptop par ye dikhega hi nahi. Apne pages phone par bhi dekho.
- **Head me heading.** Browser ko kuch dikhane wali cheez milti hai, isliye wo head ko wahin khatam kar deta hai. Uske baad ki lines body me chali jaati hain.
- **Khuli lines chhoot gayi.** Phir har text do baar aata hai, ek baar tags ke saath aur ek baar bina tags ke.

## Poora solution

[[code-tabs]]
