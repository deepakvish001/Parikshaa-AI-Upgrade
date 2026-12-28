## File jo khud dikhti hai

`loading.tsx` ko koi import nahi karta. Next.js use page ke folder me dhoondhta hai aur page ke chaaron taraf laga deta hai, `Suspense` ke fallback ki tarah. Chhote me, wo ye banata hai:

```tsx
<Layout>
  <Suspense fallback={<Loading />}>
    <Page />
  </Suspense>
</Layout>
```

Isliye layout apne links ke saath bana rehta hai, aur sirf page wala hissa badalta hai. Jis visitor ka mann badal gaya wo doosre link par click kar sakta hai, use ant tak rukna nahi padta.

## Ye turant kyun aata hai

Screen par jo `<Link>` hai wo page ke aas-paas ki cheezein pehle se mangwa leta hai: layouts, aur ye fallback. Click ke waqt wo browser me hota hi hai. Office se tabhi poocha jaata hai, aur uska jawab grey rows ki jagah le leta hai.

Jo address type karta hai use bhi yahi milta hai: server pehle fallback bhejta hai aur treks aane tak connection khula rakhta hai.

## Wahi aakaar

Spinner kehta hai "ruko". **Skeleton** kehta hai "ruko, aur wo cheez yahan aayegi". Par wo tabhi kaam ka hai jab uska size aane wali cheez jitna ho. Grey list chhoti ho to paani ki bottle wali line theek tab neeche khisakti hai jab koi us par tap karne wala ho.

Isliye skeleton page ki hi classes use karta hai. Design row ki oonchai badle to dono saath badalte hain. Heading data par nirbhar nahi hai, isliye wo pehle pal se wahan ho sakti hai.

## Jo dekh nahi sakte unke liye

Grey dabbe screen reader ko kuch nahi batate. `Loading treks…` wali line batati hai, aur `role="status"` use bolkar sunwata hai. Dabbe khud `aria-hidden` se usse chhupe hain.

## Jaan lo

- `loading.tsx` apne paas wale page ko aur neeche ke folders ke saare pages ko dhakta hai. Neeche ke kisi folder ki apni bhi ho sakti hai.
- Wo apne hi folder ke layout ko nahi dhakta. Layout data ka wait kare to visitor bina tasveer ke wait karta hai.

[[code-tabs]]
