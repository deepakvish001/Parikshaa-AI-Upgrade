## Code se pehle ek table

Strong candidate har hisse se teen sawaal bol kar poochta hai: ye kiske liye hai, kitna purana chalega, kitna time leta hai?

| Hissa | Kiske liye | Kitna purana | Time |
|---|---|---|---|
| Headlines | sabke liye | publish hone tak | kam, par poora town maangta hai |
| Greeting, saved list | ek reader | bilkul nahi | kam |
| River | sabke liye | bilkul nahi | zyada |

Har row ka apna jawab hai: pehla rakho, doosra padho, teesre ko baad me aane do. Zyada gadbad tab hoti hai jab poore page ko ek hi jawab diya jaaye.

## Kya rakha ja sakta hai

`unstable_cache` function ka result sab visitors ke ek hi box me rakhta hai. Box ka label function ke code, tumhare key words aur arguments se banta hai. Jo value function bas bahar se dekhta hai, wo label par nahi hoti. Isliye jo function headlines ke saath `readSaved(reader.id)` bhi padh le, wo Meera ki list Irfan ko de deta hai. Apne browser me ye kabhi nahi dikhta, kyunki tum ek hi reader ho. Hamesha do ke saath test karo.

Ilaaj lamba label nahi hai. Har reader ki alag rakhi list safe hai, par story save hote hi purani ho jaati hai. Sirf headlines rakho, baaki padho.

## Do darwaaze, do functions

Yahan version 16 dhyaan maangta hai.

- Server action me `updateTag("headlines")` purani entry turant khatam karta hai. Agla visitor nayi ka intezaar karta hai.
- Route handler me `updateTag` throw karta hai. Wahan `revalidateTag("headlines", { expire: 0 })` hai, asar wahi.
- `revalidateTag("headlines", "max")` docs zyada cases ke liye batate hain. Wo entry ko purana mark karta hai, agle visitor ko ek baar aur wahi deta hai, aur nayi peeche se padhta hai. Blog ke liye achha hai, is brief ke liye galat. Try karoge to doosri baar sab sahi dikhega, isliye ye aasaani se chhoot jaata hai.

Pehle publish karo, phir cache ko batao. Ulta karoge to beech ka visitor box me purani list bhar dega.

## Slow hissa

Page ka `await` poore page ko rokta hai. Wahi `await` ek alag component me, `Suspense` ke andar, sirf us component ko rokta hai. React page ko waiting text ke saath bhejta hai aur jawab usi response me baad me. Boundary sirf river ke around rakho: sabke around rakhi to pehle tukde me bas ek akela sentence hoga.

Dono chhote reads ko ek doosre ki zaroorat nahi, isliye `Promise.all` unhe saath shuru karta hai.

[[code-tabs]]

## End me ye bolo

Jahan Cache Components on hain, wahan version 16 `unstable_cache` ki jagah `"use cache"` aur `cacheTag` batata hai; table wahi rehta hai. Khaali box par do visitors ek hi pal me aayein to dono store padh sakte hain. Ye batao, aur poocho ki kya isse farak padta hai. Box ek hi server par rehta hai: kai servers ho to unhe shared cache handler chahiye.

Time aur ho to: river ke around error boundary, taaki chup office poore page ko na le doobe, aur do readers wala test jo har change par chale.
