## Idea

Tab key ko ek order muft me milta hai: tumhare HTML ka order. Phir page dekhne wale, Tab dabane wale aur page sunne wale, sab ek hi raaste par chalte hain. Gadbad tab hoti hai jab HTML kisi aur order me ho aur koi use numbers se theek karne lage.

## Kadam-kadam

**1. Pehle samjho ki number kya karte hain.** Browser sabse pehle un par jaata hai jinka `tabindex` 0 se upar hai, chhote number se bade number tak. Baaki sab uske baad aate hain. Isliye `Sugar (kg)`, jise kisi ne number nahi diya, saare number walon ke baad aata tha. Aur har naye field par poori ginti phir se karni padti.

**2. Fields ko unki jagah rakho.** Har `<div class="field">` ko poora, label ke saath, cut karo aur wahan paste karo jahan wo padha jaata hai. Board row by row bharta hai, isliye HTML ka order hi page ka order hai. Phone par wahi order ek column ban jaata hai.

**3. Har `tabindex` hata do.** Fields aur buttons apne aap Tab ke raaste me hote hain:

```html
<input id="rice" name="rice" type="number" min="0">
```

**4. Help ko button banao.** Click listener wala `<div>` sirf mouse se chalta hai. `<button>` par Tab rukta hai, wo Enter aur Space sunta hai, aur screen reader use button hi bolta hai:

```html
<button class="help" id="help" type="button">What is a card number?</button>
```

Yahan `type="button"` zaroori hai. Form ke andar saada `<button>` form bhi bhej deta.

## Aam galtiyan

- **`<div>` par `tabindex="0"`.** Ab Tab wahan rukta hai, par Enter se kuch nahi hota. Jo button ko pehle se aata hai, wo tumhe script se likhna padega.
- **Order theek karne ke bajay number theek karna.** 1 se 8 tak likh do to Tab sahi lagta hai, par page ab bhi purane order me padha jaata hai, aur agla field phir sab bigaad dega.
- **Input ko label ke bina hatana.** Shabd board ke doosre kone me hi reh jaate hain.
- **Ek field aakhir me bhool jaana.** Sirf pehle teen stops mat dekho. Aakhri button tak Tab dabao, phir Shift+Tab se poora wapas aao.

## Poora solution

[[code-tabs]]
