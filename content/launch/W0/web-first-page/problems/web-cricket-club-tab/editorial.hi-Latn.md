## Idea

Ek parcel socho. Body wo hai jo andar rakha hai. Head dibbe par laga label hai: kiske liye hai, kya hai. Label ke andar kuch kholne ko nahi hai, par uske bina parcel kho jaata hai.

`<body>` ka sab kuch browser page par rakhta hai. `<head>` ki cheezein wo apne kaam ke liye leta hai, aur title unme sabse jaana-pehchaana hissa hai.

## Kadam-kadam

**1. Shabdon ko sahi jagah rakho.** Wahi shabd do jagah do alag kaam karte hain. Body ke `<p>` me wo padhne ki ek line hain. Head me wo page ka naam hain:

```html
<title>Sunday match - Gully Stars</title>
```

Das tab khule hon to log sirf pehle kuch shabd dekh paate hain. Isliye khaas hissa pehle aata hai, aur club ka naam uske baad.

**2. Language batao.** `lang="en"` `<html>` par lagta hai, kyunki baaki sab kuch usi element ke andar hai. Computer ko sirf akshar dikhte hain. Hindi awaaz wala screen reader English shabdon ko Hindi ke niyam se padhega, aur koi samajh nahi paayega. Hindi page ko `lang="hi"` milta hai.

## Aam galtiyan

- **Hatane ki jagah copy karna.** Tab sahi hai, par line abhi bhi match ke upar khadi hai.
- **Body me `<title>`.** Browser meharbaan hote hain aur aksar use phir bhi le lete hain, isliye galti dikhti nahi. Uski jagah head hai, aur doosre programs sirf wahin dekhte hain.
- **Title ke andar tags.** `<title><p>…</p></title>` tab par tags ko saade aksharon ki tarah chhaap deta hai.
- **`lang="english"`.** Value ek tay list ka code hai. Poora shabd us list me nahi hai, isliye koi use kaam me nahi le sakta.
- **`<title>` aur `<h1>` ko ek samajhna.** Title bahar se page ka naam hai, heading page ke upar uska naam. Har page ko dono chahiye.

## Poora solution

[[code-tabs]]
