Collector office me teen desks hain, aur har desk apne papers server se maangti hai. Abhi ek kharab answer poora page khaali kar deta hai. **`desk-boundary.tsx` aur `desk.tsx` badlo** taaki desk akeli fail ho. React me sirf class hi apne children ka throw pakad sakti hai. Ids, headings aur labels waise hi rakho.

- **Waiting.** Papers aane tak desk `Opening the desk…` dikhati hai.
- **Failed.** Answer me error hai, ya ek toota paper hai jisse `PaperRows` throw karta hai. Dono me sirf wahi desk `Licences could not be opened.` (apna naam) `role="alert"` ke saath dikhati hai, aur ek button **Try again**.
- **Try again** sirf isi desk ke liye naye sire se maangta hai. Message hat jaata hai aur desk wait karti hai. Wo phir fail ho sakti hai, aur baad me chal sakti hai.
- **Doosra district** teeno desks se phir maangta hai, fail hui desk se bhi. Message yahan bhi hat jaata hai.
- **Aur kuch nahi khota.** Try again par doosri desks ke khule papers khule rehte hain. Har note ka text hamesha rehta hai, fail hui desk me bhi.

Practice line answers ko rokti hai aur tum chunte ho ki har desk kaise answer de. Type error ke saath Submit pass nahi hota.

**Example.** Answers ko jaane do: sirf Licences apna message dikhati hai. Licences ke liye `well` chuno, Try again dabao aur answer ko jaane do: `Tea shop at the bus stand` aa jaata hai.
