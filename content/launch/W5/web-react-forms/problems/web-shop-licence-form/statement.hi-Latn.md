**`licence-form.jsx` me dukaan licence ke teen step wale form ka poora raasta banao.** Abhi sirf pehla step hai. Steps, unke labels aur error texts `steps.js` me hain, aur `StepField` ek field banata hai. Ye files fixed hain.

- **Ek waqt me ek hi step** page par hai, uska title heading hai. Upar ki list me sirf khule step par `aria-current="step"` hai.
- **Next**, ya field me Enter, is step ko jaanchta hai. Koi field galat ho to step ke errors dikhte hain aur focus pehle galat field me jaata hai. Value sahi hote hi uska error chala jaata hai. Step hamesha bina errors ke khulta hai.
- Sab sahi hon to agla step khulta hai, aur teesre ke baad **Review**.
- **Back** (steps 2 aur 3) kuch nahi jaanchta. Jo likha tha sab rehta hai.
- **Review** har label ko uski value ke saath dikhata hai, aur teen buttons: **Change the shop**, **Change the owner**, **Change the place**. Har ek apna step bina Back ke kholta hai. Wahan bhi **Next** jaanchta hai, aur seedha Review par lautata hai.
- Review par **Send the form** ke baad heading `Form sent` hai, list nahi hai, aur `#receipt` hai.
- **Focus:** aage jo bhi khule, focus uski heading par hai. Page kabhi dobara load nahi hota.

**Example.** Asha Sweets, Sweets, Asha Rao, 34, Mall Road aur 208001 ke saath receipt kehti hai `Asha Sweets (Sweets), PIN code 208001. We will write to Asha Rao.`
