## Do texts, ek nahi

Field aur list dono `text` ko padhte hain. Wo badalta hai to React poora page banata hai, aur letter tabhi dikhta hai jab 1500 naam bhi taiyaar ho jaayein. Isliye page ko do texts do: field ke liye `text`, aur list ke liye ek purana text.

```tsx
const listText = useDeferredValue(text);
```

React pehle page ko naye `text` aur purane `listText` ke saath draw karta hai. Phir khaali samay me ek baar aur, naye `listText` ke saath. Beech me ek aur letter aa jaaye to wo us kaam ko chhod kar pehle letter dikhata hai.

## Pehle round me list ko baithna hai

Pehle round me bhi `PhoneBook` chalta hai, aur `PhoneBook` `NameList` ko usi purane text ke liye phir bulata hai. Abhi kuch faayda nahi hua. `memo` list ko wo round chhodne deta hai jisme uske props wahi hain:

```tsx
const Names = memo(NameList);
```

"Wahi" ka matlab bilkul wahi. `PhoneBook` ke andar likha function har baar naya hota hai, isliye `onNote` ise tod dega. `[]` ke saath `useCallback` ek hi function rakhta hai. Use `pad` ko padhna nahi chahiye, warna use hamesha pehle round ka khaali pad dikhega. Wo React ko ek chhota function deta hai, jise us samay ka pad milta hai:

```tsx
setPad((now) => (now.includes(person) ? now : [...now, person]));
```

## Nishaan

Kuch store nahi karna hai. List tabhi purani hai jab dono texts alag hain: `aria-busy={text !== listText}`.

## Aam galtiyan

- `memo` ke bina `useDeferredValue`: list har letter ke saath draw hoti hai, aur phir doosri baar bhi.
- `useCallback(…, [pad])`: likhte samay sahi, par har note naya function banata hai aur saare naam draw karta hai.
- `useCallback(…, [])` jo `pad` ko padhta hai: doosra note pehle ko mita deta hai.
- Nishaan nahi: thodi der ke liye purani khoj ke naam hi jawab lagte hain.

## Doosre tareeke, aur kab kuch na karein

Do states, jinme doosri `startTransition` ke andar badle, wahi kaam karti hain. 200 ms ka timer bhi karta hai, par wo tez phone ko bhi rukwata hai. 50 naamo ki list ke liye inme se kuch nahi chahiye: seedha code jaldi padha jaata hai, aur fark kisi ko mehsoos nahi hota.

## Poora solution

[[code-tabs]]
