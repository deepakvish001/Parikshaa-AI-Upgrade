## Idea

Kit ke selectors me ek id, do classes aur ek tag hai. Usse bhaari banne ki koshish ek aisi daud hai jise koi nahi jeetta. Layers ye daud khatam kar deti hain: browser pehle poochta hai ki **rule kis layer me hai**, aur selector ka vazan sirf ek hi layer ke andar taulta hai.

## Kadam-kadam

**1. Pehli line me kram pakka karo.**

```css
@layer kit, base, theme, states;
```

`style.css` sabse pehle link hai, isliye ye naam baaki files ke naamon se pehle mil jaate hain. Is line ke bina `theme.css` `base.css` se pehle milti hai, aur saadi base theme se jeet jaati.

**2. Kit ko uski layer me rakho.** Paste kiye rules ko `@layer kit { … }` me lapeto aur unme kuch mat badlo. Ab uski id baad wali layer ke seedhe `button` ke saamne kisi kaam ki nahi. Capital letters phir bhi dikhte hain, kyunki baad ki koi layer unke baare me kuch nahi kehti.

**3. States aakhri layer me likho.** Halke selectors kaafi hain:

```css
@layer states {
  button[aria-pressed="true"] { … }
  button:disabled { … }
  button:focus-visible { … }
}
```

Pressed aur disabled ka vazan barabar hai, isliye layer ke andar baad wala jeetta hai. Disabled baad me aata hai, aur khatam hua paper khatam dikhta hai.

**4. Ring keyboard ke liye hai.** `:focus-visible` tab lagta hai jab browser ko lagta hai ki user ko focus dikhna chahiye. Button ke liye wo keyboard hai, mouse ka click nahi.

## Aam galtiyan

- **Kit ko bahar chhod dena.** Jo rule kisi layer me nahi, wo har layer se jeetta hai, isliye purana roop bana rehta hai, kram wali line kitni bhi achhi ho.
- **Kram wali line galat jagah.** Jo naam pehle mil chuke hain wo apni jagah rakhte hain; neeche likhi line unhe hila nahi sakti.
- **Ring ke liye `:focus`.** Phir mouse ke har click par bhi ring aati hai.
- **Bina value ka `[aria-pressed]`.** Wo `"false"` par bhi lag jaata hai.

## Poora solution

[[code-tabs]]
