## Idea

Event do elements jaanta hai. `event.target` sabse andar wala hai jis par click laga: picture, count, ya khud button. `event.currentTarget` wo hai jiska listener chal raha hai: yahan hamesha button. TypeScript nahi jaan sakta ki dono me kya hoga, isliye dono `EventTarget | null` hain, aisa type jisme na `value` hai na `setAttribute`.

## Kadam dar kadam

**1. Error padho.** `Property 'value' does not exist on type 'EventTarget'` picture par click ka sach hai: picture me `value` nahi hoti. Tab `press` ko dish ki jagah `undefined` milta hai aur wo error se ruk jaata hai.

**2. Wo element lo jis par listener laga hai, aur poochho ki wo kya hai.**

```ts
const button = event.currentTarget;
if (button instanceof HTMLButtonElement) show(press(button.value));
```

`instanceof` asli sawaal hai, jo page chalte waqt poochha jaata hai. Uske baad TypeScript `value` padhne deta hai. Event ke bina bhi ho sakta hai: loop ka `dish` wahi element hai, aur use bhi yahi sawaal chahiye, kyunki list me sirf `Element` hain.

**3. Sab kuch poll se banao.** Ek press do dishes badal sakta hai. Isliye `show` chaaron par jaata hai, count likhta hai aur `aria-pressed` ek hi comparison se lagata hai, `dish.value === poll.mine`. Kisi ko yaad nahi rakhna padta ki pehle vote kahan tha.

**4. Keyboard muft me milta hai.** `button` Enter aur Space par bhi `click` bhejta hai. Tab target khud button hota hai.

## Aam galtiyan

- **`event.target instanceof HTMLButtonElement`.** Build hota hai, aur keyboard se aur khaali jagah par chalta hai. Picture, naam aur count par kuch nahi hota.
- **`as HTMLButtonElement`.** `currentTarget` ke saath chalta hai. Galti se `target` likh do to bhi build hota hai: ye shabd kuch nahi poochhta.
- **Sirf dabaya hua button banana.** Purani dish par nishaan aur ek vote zyada reh jaata hai.
- **`mousedown`.** Keyboard ise kabhi nahi bhejta.

## Poora solution

[[code-tabs]]
