## Idea

Do cheezein andar aati hain, aur dono ka khayal ulta rakhna hai. **Email** batata hai ki aap kaun ho. Log use kai tarah se likhte hain, isliye hum use ek roop me laate hain. **Password** saabit karta hai ki aap hi ho. Use hum kabhi nahi chhedte: har badlaav se koi doosra password bhi chalne lagta hai.

## Ek-ek kadam

**1. Sirf length, aur kuch nahi.** "Ek capital, ek digit" jaise rules se khaas madad nahi milti. Sab log inka ek hi jawab dete hain, `Password1`, aur chor ye jaante hain. Length se madad milti hai: chaar-paanch shabd lambe bhi hote hain aur yaad bhi rehte hain. Aaj ki salah hai ki jab sirf password maanga jaata ho, to 15 ya zyada characters hon.

```js
if (length < SHORTEST) return `Use at least ${SHORTEST} characters. A few words with spaces are fine`;
```

**2. Password zyada lamba ho to bolo.** Koi limit chahiye, warna koi ek megabyte bhejkar server ko uljhaye rakhega. Achha tareeka hai ki kam se kam 64 allow karo, hum 128 lete hain. Aakhri hissa chupchaap kaat doge to owner lambe password par bharosa karta rahega, jabki uska ek tukda hi darwaaza khol dega.

**3. Pehle gino, phir jaisa type hua waisa hi hash karo.** Password ke aas-paas kahin `trim` nahi.

**4. Email ke liye ek function, dono routes me.** Agar sirf judte waqt email saaf hota hai, to jo `Meera@Example.com` likhkar juda aur login par phir waisa hi likhta hai, use bataya jaayega ki password galat hai. Saaf email se member dhoondho, saaf email hi rakho.

**5. Hash ban jaane ke baad email dhoondho.** Jab aap `makeHash` ka intezaar kar rahe ho, tab koi aur usi email se jud sakta hai.

## Aam galtiyan

- **Login par length ka rule.** Wahan iski zaroorat nahi hai, aur naye rule se pehle ke members andar nahi aa paate.
- **Doosri scripts aur emoji par `.length`.** Wo kai emoji ko 2 ginta hai. `[...password].length` har code point ko ek baar ginta hai.
- **Email se dots ya `+` hatana.** Kuch mail services me ye do alag log hote hain.

## Kaam par

Asli server un passwords ko bhi mana karta hai jo kahin aur se chori hui lists me hain, chahe kitne bhi lambe hon. Wo database me hi email ko unique rakhta hai, aur ek mail bhejkar dekhta hai ki address unhi ka hai. Jawab se ye pata chalta hai ya nahi ki kaun member hai, ye agle problem ki kahani hai.

## Poora solution

[[code-tabs]]
