## Idea

Akele per cent ka koi matlab nahi; wo hamesha **kisi cheez ka** hissa hota hai. CSS me wo cheez bahar wale box ka koi naap hai. Bas ek sawaal poocho: *kiska per cent?* Jawab property par tika hai.

| Property | Bahar wale box ki kis cheez se: |
|---|---|
| `height` | uski height |
| `width` | uski width |
| `padding`, `margin`, chaaron side | uski **width** |

## Kadam-kadam

**1. Paani.** Uska box tank hai, aur tank ki apni height hai:

```css
.level-75 {
  height: 75%;
}
```

240px ke tank me ye 180px hai, aur chowkidar ke 96px ke tank me 72px. Ek hi rule dono ka kaam karta hai, kyunki usme px ka naam hi nahi.

**2. Pipe.** Wo `.roof` par rakha hai, jo ghar se thodi kam chaudi hai. Isliye `width: 80%` chhat ka 80% hai, ghar ya screen ka nahi. Sabse paas ka bahar wala box tay karta hai.

**3. Naam.** `.plate` seedha `.house` ke andar hai:

```css
.plate {
  padding: 5% 10%;
}
```

280px chaude ghar par ye upar aur neeche 14px aur dono side 28px hai. Pehla number bhi width se hi ginta hai. Ajeeb lagta hai, par iska fayda hai: box ki height aksar uske andar ki cheezon se badhti hai. Agar padding us height se ginti, to zyada padding box ko ooncha karti, aur usse padding aur badhti, bina ant ke. Width pehle se pata hoti hai.

## Jab per cent wali height kuch nahi karti

`height: 75%` ko aisa parent chahiye jiski height pata ho. `.tank` ki height hata do, to browser ke paas ginne ko kuch nahi bachta; wo 75% ko `auto` maan leta hai aur paani gayab ho jaata hai. Per cent wali height bejaan lage to pehle parent ko dekho.

## Aam galtiyan

- **Haath se kiya hisaab.** 180px, 64px aur 16px ek screen ke teen tank ke liye sahi hain. Chhota tank poora bhara dikhta hai, aur phone par oonche tank bhi galat ho jaate hain.
- **Upar ki padding ko height ka hissa samajhna.** Koi dekhta hai ki plate lagbhag 60px oonchi hai, use 14px chahiye, aur wo 25% likh deta hai. Par yahan 25% ka matlab ghar ki width ki chauthai hai: 70px.
- **Pipe ke liye `vw`.** Wo screen se ginta hai. Jab ek row me chaar ghar ki jagah do ho jaate hain, to chhat screen se alag tarah badalti hai.

## Poora solution

[[code-tabs]]
