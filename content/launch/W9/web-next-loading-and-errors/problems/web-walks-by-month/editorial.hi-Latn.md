## Dheeme hisse ke chaaron taraf, bas utna

`Suspense` us hisse ke chaaron taraf line kheenchta hai jo baad me aa sakta hai. Uske bahar ka sab kuch turant bhej diya jaata hai. Isliye sawaal hamesha yahi hai: visitor ka kis cheez par pehle se haq hai? Heading sirf address par nirbhar hai, aur links hamesha wahi hain. Sirf walks ko rukna hai.

```tsx
<Suspense key={month.id} fallback={<p>Asking the guide…</p>}>
  <WalkList month={month.id} />
</Suspense>
```

Line bahut chaudi ho, poore page ke chaaron taraf, to fallback links ko bhi hata deta hai, aur jisne galat mahine par click kiya use uska wait karna padta hai.

## Purane walks kyun rehte hain

`<Link>` par click page ko ek **transition** me badalta hai. Transition me React kuch se kuch-nahi par wapas jaane se bachta hai: boundary apna content pehle se dikha rahi ho, to React naya content taiyaar hone tak use wahin rehne deta hai. Aksar ye achha lagta hai, kyunki page jhilmilata nahi.

Yahan ye galat hai. June par click ke neeche May ke walks jawab jaise lagte hain, aur galat jawab jaise.

## Har mahine ki nayi boundary

`key` React ko batati hai ki kaun kaun hai. `key={month.id}` ke saath June ki boundary May wali boundary nahi hai jisme content badla ho; wo doosri hai. Nayi boundary ne abhi kuch dikhaya hi nahi, isliye rakhne ko kuch nahi hai, aur wo apne fallback se shuru hoti hai.

Key `Suspense` par honi chahiye. Andar `WalkList` par ho to list nayi banti hai, par uske aas-paas ki boundary wahi purani hai, aur faisla boundary karti hai.

## Kab kya

- Naya content kisi aur cheez ki **jagah leta hai** (doosra mahina, doosra insaan): key do, aur dikhao ki wo raaste me hai.
- Naya content **lagbhag wahi** hai (search field me ek letter zyada): key mat do, purani list rakho, aur chaaho to use pal bhar ke liye halka kar do.

## Aam galtiyan

- **Yahan `loading.tsx` par bharosa.** Jab koi page par aata hai tab wo chalta hai. Jab sirf `?` ke baad ka hissa badalta hai, page wahi rehta hai, aur wo dobara nahi dikhta.
- **Aisi key jo har draw par nayi ho**, jaise koi random number. Tab fallback tab bhi chamakta hai jab kuch badla hi nahi.

[[code-tabs]]
