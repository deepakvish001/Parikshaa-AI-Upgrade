## Idea

Theme ka matlab hai **wahi page, rangon ka doosra set**. Button sirf `<html>` tag par ek shabd likhta hai. Raat ka har rule usi shabd se shuru hota hai, isliye shabd ke rehne tak chalta hai aur uske jaate hi hat jaata hai. Light rangon ko koi haath nahi lagata.

## Kadam-kadam

**1. Rules ko shabd se baandho.** Selector value maangta hai, sirf attribute nahi:

```css
[data-theme="dark"] body { color: #e9e4d6; background-color: #15181d; }
[data-theme="dark"] .card { background-color: #20252d; border-color: #3b4350; }
[data-theme="dark"] .muted { color: #a8aeb8; }
[data-theme="dark"] a { color: #8fc7ff; }
```

Sirf `[data-theme]` likhte to rules `light` par bhi lagte, aur doosri baar dabane se kuch na badalta.

**2. Jo hisse browser banata hai.** Fields ya scroll bar ka rang kisi ne nahi likha. Ek property browser se uska apna dark set maangti hai:

```css
[data-theme="dark"] { color-scheme: dark; }
```

Wo `<html>` par lagti hai, kyunki page ka scroll bar usi element ka hai. Fields use wahin se inherit karte hain.

**3. Jo hissa badalna nahi chahiye.** Note ka background peela hai, par uske text ka apna koi rang nahi. Wo aas-paas se rang leta hai. Dark me ye peele par halka rang hota hai, jo koi padh nahi sakta. Isliye hum syaahi wapas dete hain:

```css
[data-theme="dark"] .note { color: #2b2a26; }
[data-theme="dark"] .note .muted { color: #655f52; }
```

Isse ek achhi aadat nikalti hai: jo rule background lagata hai, wo text ka rang bhi lagaye.

## Phone ki apni dark setting ka kya?

Bahut log apne poore phone ke liye dark chunte hain. Page ise `@media (prefers-color-scheme: dark)` se poochh sakta hai. Asli sites isi pasand se shuru karti hain aur button ko use badalne deti hain. Yahan hum ise check nahi karte, kyunki check karne wala browser hamesha light par rehta hai.

## Aam galtiyan

- **Peele note par halke shabd.** Kisi bhi dark theme me sabse pehle yahi dekho: dark page ke andar ek light box.
- **Dark card par safed fields.** `color-scheme` chhoot gaya.
- **`body` par `color-scheme`.** Fields badal jaate hain, par scroll bar safed rehta hai.
- **Light rules ko badalna.** Phir wapas aane ka raasta nahi bachta.
- **Poora kaala aur poora safed.** Raat me dono ek doosre ke saamne bahut chamakte hain. Bahut gehra grey aur garm halka rang aankhon ko aaram dete hain.

## Poora solution

[[code-tabs]]
