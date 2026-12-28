## Sabke liye ek pattern

Layout me `title` ek object ho sakta hai:

- `template: "%s · Raktdaan Camp"` neeche ke har page ka title `%s` ki jagah rakhta hai.
- `default` un pages ke liye hai jinka title nahi hai. Template ho to ye zaroori hai.

Pages pehle jaisa chhota text export karte hain aur pattern ke baare me kuch nahi jaante. Camp ka naam ek jagah badlo, har tab badal jaata hai. Naam haath se jodoge to jis page ka khayal nahi aaya wo uske bina reh jaayega.

## Template neeche ke pages ke liye hai

Template apne layout ke **neeche** ke segments par chalta hai, usi folder ke page par nahi. Home page root layout ke barabar me hai. Title na ho to wo `default` leta hai, aur yahan yahi chahiye.

Page chahe to bahar nikal sakta hai: `title: { absolute: "…" }` jaisa ka taisa liya jaata hai.

## Icon

`icons: "/drop.svg"` se `<link rel="icon" href="/drop.svg">` banta hai. `public` ki files site ki jad se di jaati hain, isliye `public` kabhi address me nahi aata. Bina code ka doosra tareeka bhi hai: `app` folder me `icon.svg` naam ki file.

Metadata ke fields aapas me milaaye nahi jaate: jo page apne `icons` export karta hai, wo layout ke saare icons ki jagah le leta hai.

[[code-tabs]]
