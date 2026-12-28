Bunkar har shuttle par ek dhaaga lagata hai. Is page par `Red` par click karne se poora loom laal ho jaata hai. **`loom.jsx` ko aise badlo ki har shuttle apna dhaaga khud rakhe.** Baaki files fixed hain. `Loom` ko list `shuttles` milti hai, har ek me `id` aur `name` hai. Class `thread`, list wala shuttles ka order, aur har ek me buttons `Red`, `Indigo` aur `Gold` waise hi rakho.

- Shuru me har shuttle ke `.thread` me `No thread` likha hai.
- Colour par click sirf usi shuttle ko badalta hai jisme wo button hai: uske `.thread` me colour aata hai, jaise `Red`. Baaki waise hi rehte hain.
- Har shuttle me uske dhaage wale button ka `aria-pressed` `true` hai, baaki do ka `false`.
- Doosra colour pehle ki jagah le leta hai. **Usi** colour par doosra click dhaaga utaar deta hai: phir `No thread`, aur koi button pressed nahi.

**Add a shuttle** `main.jsx` me taiyaar hai. Wo aakhir me ek `Spare shuttle` jodta hai, bina dhaage ke, aur baakiyon me kuch nahi badalta. Do spare ka naam ek hi hai, par dhaaga har ek ka apna hai.

**Example.** Left shuttle me `Red` par click karo, phir middle wale me `Gold` par. Teeno shuttles me `Red`, `Gold` aur `No thread` likha hai.
