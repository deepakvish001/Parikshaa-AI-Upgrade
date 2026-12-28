## Idea

Size aur paper us sheet ko badalte hain jo kahani ke charon taraf hai. Isliye state ko kahani ke bagal ke kisi chhote hisse me nahi khiska sakte. Par tum state sheet ko de sakte ho, aur kahani use bahar se bani-banayi pakda sakte ho.

## Kadam dar kadam

**1. State sheet ke paas hai.** Use nahi pata ki uspar kya likha hai:

```tsx
function Paper({ children }: { children: ReactNode }) {
  const [size, setSize] = useState(2);
  …
  return (
    <article id="paper" className={…}>
      <Tools … />
      {children}
      <Tools … />
    </article>
  );
}
```

**2. Page kahani ko uske tags ke beech likhta hai.**

```tsx
<Paper>
  <h2>{title}</h2>
  {story.map((part) => <Paragraph … />)}
</Paper>
```

**3. Koi paragraph draw kyon nahi hota.** `<Paragraph … />` sirf ek paragraph ka description hai. Ye descriptions tab bante hain jab `ReadingPage` chalta hai, aur uske paas koi state nahi, isliye wo ek hi baar chalta hai. Size badalne par sirf `Paper` chalta hai. Use jo `children` milte hain wo bilkul wahi pehle wale objects hain. React usi jagah wahi description dekhta hai aur us hisse ko chhod deta hai.

**4. Meanings khule kyon rehte hain.** Har paragraph apna `open` khud yaad rakhta hai. Wo tab tak rehta hai jab tak React ko page me usi jagah wahi component dikhta hai.

## Ek aur sahi tareeka

`const QuietParagraph = memo(Paragraph)` chalta hai agar uske saare props wahi rahein. Yahan `hard={{ word, meaning }}` har baar naya object banata hai, isliye wo objects component ke bahar ek hi baar banane padenge. `children` wala tareeka iske bharose nahi hai.

## Aam galtiyan

- **`Paper` ko `ReadingPage` ke andar likhna.** Har draw ek naya function banata hai, jo React ke liye alag component hai. Wo purani sheet phenk deta hai: meanings band, focus gayab, aur sab kuch draw.
- **Do sheets, ek din ki aur ek raat ki.** Ek branch me `<section>` aur doosri me `<article>` ho, to paper badalne par kahani har baar nayi banti hai. Ek hi element rakho aur uski class badlo.
- **Raaste me bane object ke saath `memo`.** Object waisa hi dikhta hai par naya hai, isliye kuch bhi chhodta nahi.
- **Har tools me apna size.** Jis set ko tumne nahi dabaya wo purana size dikhata hai.

## Poora solution

[[code-tabs]]
