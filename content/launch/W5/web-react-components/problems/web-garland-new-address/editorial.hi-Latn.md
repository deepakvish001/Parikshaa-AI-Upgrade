## Idea

Panel ke do parent hain. Page me wo `#layer` me hai, order form se door. React me wo ab bhi `PlaceField` ka child hai, aur isliye order form ka bhi. HTML pehle parent ko dekhta hai, isliye ek form doosre ke andar nahi hai. React ke events doosre ko dekhte hain, aur yahi hairani ki baat hai.

## Kadam dar kadam

**1. Kahin aur banao.** `createPortal` leta hai ki kya banana hai aur kahan:

```tsx
return createPortal(<div className="panel" role="dialog">…</div>, document.getElementById("layer")!);
```

Props aur state hamesha ki tarah chalte hain. Sirf page me jagah doosri hai.

**2. Submit ko panel me hi rakho.** React ka event component se component upar jaata hai. Isliye panel ka `submit` order form ke `onSubmit` tak bhi pahunchta hai, jabki page me wo form uske bahar nahi hai.

```tsx
event.preventDefault();
event.stopPropagation();
```

Pehli line browser ko page dobara load karne se rokti hai. Doosri line event ko order form tak pahunchne se pehle rokti hai.

**3. Jodo, chuno, band karo.** Jagahon ki list `PlaceField` rakhta hai. Chuni hui jagah order form ki hai, isliye use `onPlace(address)` se batate hain. Ye sab ek hi event me hota hai, isliye React ek baar draw karta hai: naya option aur nayi choice saath aate hain.

**4. Focus le jao.** Jodne ke baad wo select par jaata hai, jahan nateeja dikhta hai. `Close` ya `Escape` ke baad wo `New address` par lautta hai. Panel page par sirf khule rehne tak hai, isliye uska field har baar khaali hota hai, aur `autoFocus` focus wahan rakhta hai.

## Aam galtiyan

- **`stopPropagation()` nahi.** Address jud jaata hai, aur usi pal ek order purani jagah ke liye chala jaata hai.
- **Naya address sirf list me jaata hai.** Select me ab bhi purani jagah hai, aur garlands wahin jaate hain.
- **Click wala button, par form nahi.** Mouse se sab theek hai, par field me `Enter` kuch nahi karta. Form dono deta hai.
- **Panel ko bas hata diya.** Focus uske andar tha, aur ab kahin nahi hai.

## Poora solution

[[code-tabs]]
