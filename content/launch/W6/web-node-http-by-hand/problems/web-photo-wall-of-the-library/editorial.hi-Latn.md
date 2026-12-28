## Idea

Address bas ek text hai jo kisi anjaan ne likha hai. File ka path banne se pehle wo teen kadam se guzarta hai, aur unka kram hi poora sabak hai: **decode karo, nikaalo ki wo kahan le jaata hai, phir dekho ki wo jagah folder ke andar hai ya nahi.** Jo check pehle aata hai wo aise text ko dekhta hai jo baad me abhi badlega.

## Ek-ek kadam

**1. Ek baar decode, `try` ke andar.** `pathname` query chhod deta hai par `%` code rakhta hai. `decodeURIComponent` `%20` ko space banata hai aur akele `%` par throw karta hai:

```js
name = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
```

Hamara handler `async` function hai. `try` ke bina error ek rejected promise ban jaata hai jise koi nahi sunta, aur Node poora server band kar deta hai.

**2. Wo kahan le jaata hai?** `join(WALL, name)` har `..` ko suljha kar asli jagah deta hai. `resolve` se kaam nahi chalega: `/` se shuru hone wala naam use folder bhula deta hai.

**3. Andar ya bahar?** `file.startsWith(WALL + sep)`. End ka `sep` zaroori hai: `wall-old` bhi `wall` se hi shuru hota hai.

**4. Padho, ya 404.** File nahi hai, folder hai, mana kiya hua character hai: `readFile` har baar fail hota hai, aur ek hi `catch` jawab deta hai. Wall ke bahar bhi wahi `404` hai; `403` poochne wale ko bata deta ki wahan kuch hai.

**5. Type.** Browser content-type dekhta hai, naam nahi. Jo CSS file `text/plain` ban kar jaaye, use doctype wala page use nahi karta. Anjaan ending ke liye `application/octet-stream` kehta hai "bas bytes hain".

## Aam galtiyan

- **`new URL` par bharosa.** Wo `/../` aur `/%2e%2e/` ko khud mod deta hai, isliye pehli koshishein safe lagti hain. Par uske liye `%2f` slash nahi hai, aur `/..%2fmembers.json` nikal jaata hai.
- **Decode se pehle `..` dhoondhna.** Us waqt `%2e%2e%2f` me ek bhi dot nahi hai.
- **`readFile(file, "utf8")`.** Pehli `.jpg` tak sab theek chalta hai, uske bytes text nahi hain. Bytes jaise hain waise bhejo.

Kaam par log `express.static` lete hain ya ye nginx par chhod dete hain. Dono yahi kadam chalte hain.

## Poora solution

[[code-tabs]]
