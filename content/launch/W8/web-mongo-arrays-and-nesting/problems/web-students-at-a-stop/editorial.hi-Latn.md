## Idea

Filter me field ka naam hota hai aur wo value jo uski honi chahiye. Jab field **kisi object ke andar** ho, to uska naam wahan tak ka poora raasta hai, har kadam par ek dot: `home.stop`. Dot wala naam quotes me likhna padta hai, warna JavaScript use padh nahi paata.

[[code-tabs]]

## Database kya karta hai

Har student ke liye wo pehle `home` par jaata hai, phir `stop` par, aur compare karta hai. `home` hai hi nahi to compare karne ko kuch nahi: student bas milta nahi, aur kuch tootta nahi. Isiliye hostel ke students ke liye alag line nahi likhni padti.

Raasta aur lamba bhi ho sakta hai. Agar stop khud ek object hota, to aap `"home.stop.name"` likhte.

## Aam galtiyan

- **`{ stop }`** document ke upar hi `stop` field dhundhta hai. Kisi student me wo nahi hai, isliye list khaali aati hai, aur batane ke liye koi error bhi nahi aata. Jab search ko kuch bhi na mile, to sabse pehle raasta dekho.
- **`{ home: { stop } }`** aise students maangta hai jinka *poora* `home` sirf `{stop: "Peepal Chowk"}` ho, aur kuch nahi. Hamare students me `village` aur `km` bhi hain, isliye koi fit nahi hota.
- **Sab padhna, phir JavaScript me `filter`.** Nau bachche dhundhne ke liye poora school mangwana padta hai. Aur jis pehle student ka `home` nahi hai, wahin `s.home.stop` error de deta hai.
- **Text ki jagah pattern.** `new RegExp(stop)` ko `Peepal Chowk Market` bhi mil jaata hai.
