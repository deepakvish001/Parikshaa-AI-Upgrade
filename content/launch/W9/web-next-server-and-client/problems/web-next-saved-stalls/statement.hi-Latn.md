Handloom fair me log pehle ghoomte hain, kharidte baad me hain. Page par ek press se stall save ho jaata hai. Par page dobara kholo to wo sab bhool jaata hai.

Saved stalls ko browser ke `localStorage` me rakho: ek chhota store jo page band hone par bhi rehta hai. Wo **sirf browser me** hota hai. Client component do baar banta hai, pehle server par HTML ke liye, phir browser me. Browser me uska pehla roop server jaisa hi hona chahiye, warna React error deta hai.

**`components/stall-saver.tsx` poora karo.**

- `Save stall 11` dabane par stall save hota hai, agli baar dabane par hat jaata hai. Button par `aria-pressed` hai, `true` ya `false`, aur upar ki line ginti hai: `Saved: 1`. Ye pehle se chalta hai.
- Page dobara khulne par saved stalls pehle ki tarah pressed hon aur gine jaayein. Jo stall hata diya tha, wo hata hi rahe.
- Uske baad ek aur stall dabane par purane bhi bane rahein.
- Server nahi jaan sakta ki tumne kya save kiya. Uske HTML me saare stalls hain, koi pressed nahi, aur `Saved: 0`. Browser me page jaagte hi saved wale dikhne lagte hain.
- Page koi error nahi deta, na pehli visit par, na baad ki kisi visit par.

**Example.** Stall 4 aur 42 save karo aur page dobara kholo: `Saved: 2` likha hai, aur yahi dono pressed hain.
