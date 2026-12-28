## Idea

Har picture ke paas kehne ko kuch nahi hota. `alt` likhne se pehle poochho ki picture hata dein to page kya khoyega. Yahan teen jawab hain, aur har jawab se alag tarah ka `alt` banta hai.

## Kadam-kadam

**1. Sirf sajawat jaati hai.** Rangoli ka border aur chhote icons wahi baat dohrate hain jo pehle se likhi hai. Khaali `alt` screen reader se kehta hai ki inhe chhod do:

```html
<li><img class="icon" src="clock.svg" width="48" height="48" alt=""> Open from 10 am to 9 pm</li>
```

`alt` me "clock" ho to sunai dega "clock, Open from 10 am to 9 pm". Yaani har line me ek faaltu shabd.

**2. Jaankari jaati hai.** Tareekh sirf poster ke andar likhi hai. Picture ka text bana hua chitra hai, screen reader use padh hi lega aisa bharosa nahi. Isliye sab kuch `alt` me jaata hai: naam, tareekh, jagah aur ticket.

**3. Raasta jaata hai.** Link ka naam uske andar ki cheez se banta hai. Andar bas picture ho to uska `alt` hi link ka naam ban jaata hai:

```html
<a href="#way"><img src="map.svg" width="200" height="140" alt="Way to the mela"></a>
```

Ab reader kehta hai "Way to the mela, link". "Map with a red pin" chitra batata hai, par matlab chhupa deta hai.

## Aam galtiyan

- **`alt` likhna hi nahi.** Screen par sab waisa hi dikhta hai, par iska matlab hai "koi bhool gaya". Tab kuch screen readers file ka naam padh dete hain.
- **Har jagah khaali `alt`.** Page chup ho jaata hai, aur do links ka naam chala jaata hai.
- **Aadha poster.** Tareekh ho par jagah na ho, to log galat maidan me pahunchenge.
- **"icon of" likhna.** Page par koi icon ke liye nahi aata.

Kisi aur page par isi ghadi ko shabd chahiye ho sakte hain, jaise jab wo akeli ho aur paas me text na ho. Sirf picture nahi, uski jagah bhi dekho.

## Poora solution

[[code-tabs]]
