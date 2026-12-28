## Idea

File me aap kaise type karte ho aur page kaisa dikhta hai, ye do alag baatein hain. Browser Enter, Tab aur kitne bhi spaces ko daba kar ek hi space bana deta hai. Ise **collapsing white space** kehte hain.

Sunne me bura lagta hai, par ye kaam ki cheez hai. File ko padhne me aasaan rakhne ke liye aap lambi lines tod sakte ho aur tags ko daayein khiska sakte ho, page wahi rehta hai.

## Kadam-kadam

**1. List.** Bechne ki chaar cheezein chaar alag tukde hain, isliye tags ke chaar jode hain:

```html
<p>Bhel puri - 20 rupees</p>
<p>Lemon water - 10 rupees</p>
```

Paragraph hamesha nayi line se shuru hota hai, laptop par bhi aur phone par bhi. Jo kaam spaces ki kataar nahi kar paayi, wo ab dash karta hai: naam ko daam se alag karna.

**2. Vaakya.** Yahan ulti galti hui. Kisi ne socha ki file ki har line ko `<p>` chahiye. Par paragraph ek **baat** hai, file ki line nahi. Use kahan todna hai, ye page khud screen ki chaudai dekh kar tay karta hai.

## Jo `<p>` bahar reh gaya

Mann karta hai ki purana joda rehne do aur chaar naye uske andar likh do. Par ek paragraph ke andar doosra paragraph nahi aa sakta. Agla `<p>` aate hi browser bahar wale ko band kar deta hai, aur ant ka akela `</p>` ek aur bana deta hai. Nateeja: list ke upar ek khaali patti aur neeche ek khaali patti.

## Aam galtiyan

- **Aur spaces, aur Enter.** Das ho ya sau, page ek hi dikhata hai.
- **File ki har line par ek `<p>`.** Chaudi screen par vaakya ajeeb jagah toot jaata hai.
- **Paragraph ke andar line todna.** Iske liye bhi tags hain; agle chapter me milenge. Alag cheezon ko phir bhi alag paragraph chahiye.

## Poora solution

[[code-tabs]]
