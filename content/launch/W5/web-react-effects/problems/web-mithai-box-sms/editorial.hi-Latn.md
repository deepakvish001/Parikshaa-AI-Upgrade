## Idea

Starter me do effects hain, aur sahi page me ek bhi nahi. Effect isliye hota hai ki React ke bahar ki koi cheez us haalat ke saath rahe jo page dikha raha hai. Yahan dono kaam aise nahi hain. Total state se nikalta hai, isliye use nikaal lo. Message ki ek wajah hai, aur wo wajah button ka dabna hai, isliye wahi use bhejta hai.

## Kadam dar kadam

**1. Total draw karte waqt nikaalo.**

```jsx
const total = boxes * sweet.price;
```

Uski state aur uska effect dono hat sakte hain. Effect ke saath React page ko ek baar purane total ke saath draw karta tha, phir doosri baar naye ke saath.

**2. Handler me bhejo.**

```jsx
function order() {
  sendSms(mobile, `Order: ${count} of ${sweet.name}, ₹${total}`);
}
```

Handler usi draw me bana tha jo insaan ne dekha. Isliye message wahi kehta hai jo dabate waqt page par likha tha.

**3. Flag hatao.** `ordered` sirf effect ko button dabne ki khabar dene ke liye tha. Ab uski zaroorat kisi ko nahi.

Ek sawaal jo madad karta hai: ye code kyun chalta hai? "Kyunki page ab ye dikha raha hai" effect hai. "Kyunki kisi ne wo dabaya" handler hai.

## Aam galtiyan

- **Saari values effect ki list me, jaise starter me.** Order ke baad har naya box aur Mobile ki har key ek message bhejti hai.
- **List me sirf `[ordered]`.** Ab badlav chup hain. Par pehle order ke baad flag upar hai aur upar hi rehta hai, isliye doosri baar dabane se kuch nahi badalta aur kuch nahi jaata.
- **Pichhla text state me rakhna aur badalne par bhejna.** Do alag orders chalte hain. Wahi order do baar ho to text wahi hai, badlav nahi, doosra message bhi nahi.
- **Boxes ke handlers me total set karna.** Phir doosri mithai ka daam naya hai aur total ab bhi purana.

## Poora solution

[[code-tabs]]
