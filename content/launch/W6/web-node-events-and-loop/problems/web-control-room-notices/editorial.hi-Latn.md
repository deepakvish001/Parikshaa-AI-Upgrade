## Idea

JavaScript chalte code ko beech me kabhi nahi rokta. Jise intezaar karna hai wo ek queue me khada hota hai, aur Node queues ko ek tay order me khaali karta hai: pehle `process.nextTick`, phir promises, aur jab dono khaali hon tabhi wo timers ki taraf badhta hai.

## Ek-ek kadam

**1. `atOnce` yaani `process.nextTick(fn)`.** Iski queue chalte callback ke khatam hote hi dekhi jaati hai, promises se pehle. Seedha `fn()` call karna bahut jaldi hoga: `lamp on` abhi print hona baaki hai.

**2. `soon` yaani `queueMicrotask(fn)`.** Ye wahi queue hai jisme har `.then` intezaar karta hai, isliye order bas line me lagne ka order hai.

**3. `later` yaani `setTimeout(fn, 0)`.** Timer ko baari event loop deta hai, aur loop tabhi aage badhta hai jab dono queues khaali hon. Koi promise job ek aur job jod de to use aur rukna padta hai: isliye lambi chain bhi pehle khatam hoti hai.

**4. Aur `await`?** Apne pehle `await` tak async function seedha code hai: `Ravi sets out` turant aata hai. Function ka baaki hissa promises ki queue me rukta hai, bilkul `.then` ki tarah.

Ek jaal: ES module ke top level par promises `nextTick` se pehle aate hain, kyunki module ka apna code pehle se ek promise job ki tarah chalta hai. Isiliye `main.js` `readFile` ke callback se shuru karta hai.

## Aam galtiyan

- **`soon` ke liye `nextTick`.** Ye line todta hai: zyada der se ruke promises peeche reh jaate hain.
- **`later` ko promise ke ek-do steps banana.** Tab tak chalta hai jab tak kisi ki chain me teen na hon.
- **Sab kuch `nextTick` me.** Uske functions naye jodte rahein to kisi timer ya file ki baari kabhi nahi aati.

## Poora solution

[[code-tabs]]
