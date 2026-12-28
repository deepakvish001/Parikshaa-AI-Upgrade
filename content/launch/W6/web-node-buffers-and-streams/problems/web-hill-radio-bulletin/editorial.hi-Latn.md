## Idea

JavaScript ki string letters se banti hai; file, taar ya radio **bytes** le jaate hain, yaani 0 se 255 tak ke numbers. UTF-8 wo niyam hai jo ek ko doosre me badalta hai, aur wo har letter ko barabar jagah nahi deta: `R` ek byte leta hai, `°` do, `₹` aur Hindi ka har chinh teen, emoji chaar. Isliye `length` kabhi nahi bata sakta ki text ko kitni jagah chahiye.

## Ek-ek kadam

**1. Letters.** Statement `text.length` hi maangta hai. Asal me wo un 16-bit units ko ginta hai jinme JavaScript string rakhta hai. Zyadatar letters ek unit ke hain, emoji do ka.

**2. Bytes.** `Buffer.byteLength(text, "utf8")` bytes banaye bina unhe gin leta hai. `Buffer.from(text).length` bhi yahi number deta hai, kyunki Buffer ki `length` uske bytes hain.

**3. Fit hota hai?** Limit se bytes ki tulna karo, kyunki radio ki limit bytes me hai. "Zyada nahi" ka matlab `<=` hai.

**4. Wapas text.** Buffer bas numbers ki ek line hai. `bytes.toString("utf8")` use usi niyam se padhta hai aur `₹` ke teeno bytes ko phir se jod deta hai.

## Aam galtiyan

- **Bytes ke liye `text.length`.** Seedhi English me dono numbers barabar hote hain, isliye galti pehle `°` tak chhupi rehti hai.
- **Har byte ka ek letter.** `String.fromCharCode(...bytes)` `°` ko `Â°` bana deta hai: bytes sahi hain, unhe padhne ka niyam galat hai.
- **Buffer hi return kar dena.** Template string ke andar wo khud text ban jaata hai, aur pata nahi chalta ki wo string tha hi nahi.

Kaam par bhi yahi fark wahan dikhta hai jahan limit bytes me ho: `content-length` header, database ka column, SMS.

## Poora solution

[[code-tabs]]
