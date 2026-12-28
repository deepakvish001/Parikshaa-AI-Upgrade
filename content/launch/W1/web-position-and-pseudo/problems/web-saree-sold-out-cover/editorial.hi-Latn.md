## Idea

Picture ka size tumhe pata nahi: har screen par aur har saree ke liye alag hai. Isliye cover ko size do hi mat. Use picture ki chaaro sides par pakdo, aur wo unke beech khinch jaata hai.

## Kadam-kadam

**1. Frame chuno.** Absolute element apne sabse paas wale us ancestor se naapa jaata hai jiski position ho. Yahan frame picture hai, card nahi:

```css
.picture { position: relative; }
```

**2. Chaaro sides pakdo.** `inset: 0` chhota roop hai `top: 0; right: 0; bottom: 0; left: 0` ka:

```css
.cover {
  position: absolute;
  inset: 0;
}
```

`left` aur `right` dono diye hon aur width na ho, to browser width khud nikaalta hai. Height ke saath bhi yahi hota hai. Badi picture par cover apne aap bada ho jaata hai.

**3. Words ko beech me lao.** Cover ka size ab tay hai, isliye beech me rakhna uske apne layout ka aam kaam hai:

```css
.cover {
  display: grid;
  place-items: center;
}
```

Ek line ho ya do, text ka box beech me khada hota hai.

## Aam galtiyan

- **Card par `position: relative`.** Card me naam aur daam bhi hain, isliye cover unhe chhupa deta hai. Frame wahi element ho jise dhakna hai.
- **`width: 100%; height: 100%`, par `top` nahi.** Size sahi hai, par cover flow me jahan tha wahin rehta hai: picture ke theek neeche.
- **Words ko padding se neeche dhakelna.** `138px` 300px ki oonchai par sahi dikhta hai. Phone ki 190px par wo bahut neeche hai.

## Poora solution

[[code-tabs]]
