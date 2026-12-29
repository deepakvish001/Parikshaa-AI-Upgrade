**`components/hut.tsx` poora karo, jo ek hut draw karta hai, taaki ek chup hut se `Huts tonight` page na toote.** Aaj Saddle Hut ka radio kharab hai aur poora page fail ho jaata hai. Page aur `lib/huts.ts` ka `groupsTonight()` taiyaar hain. `groupsTonight(id)` ek promise deta hai: groups ke naamon ki list ka, ya hut jawab na de to error ka.

Hut ka naam hamesha dikhta hai. Uske neeche teen me se ek cheez aati hai:

- **Groups hain:** har ek ka ek `<li>`, diye hue order me.
- **List khaali hai:** text `No group tonight`, aur koi `<li>` nahi.
- **Hut ne jawab nahi diya:** text `No answer from this hut`, aur koi `<li>` nahi.

Aakhri do ek hi khabar nahi hain. Pehli me hut khaali hai; doosri me kisi ko upar jaakar dekhna padega. Isliye ek ki jagah doosra kabhi mat dikhao.

Ek chup hut ka baaki huts par asar nahi hona chahiye, aur teeno chup hon tab bhi page khulta hai. Error ke apne shabdon me club ke radio relay ka naam hota hai. Wo server ke log ke liye hain, page ke liye kabhi nahi.
