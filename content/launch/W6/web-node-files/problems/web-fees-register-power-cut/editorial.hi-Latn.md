## Idea

Likhne me waqt lagta hai, aur us dauraan file na purani hoti hai na nayi. Us pal ko tum mita nahi sakte. Par tum chun sakte ho ki wo **kis** file ke saath ho: ek aisi file jiski abhi kisi ko zaroorat nahi.

## Ek-ek kadam

**1. `fees.json` padho aur payment jodo**, sab memory me. Disk par abhi kuch nahi badla.

**2. Poora naya register uske bagal me likho**, `fees.new.json` naam se. Yahan bijli gayi to sirf wahi file tootti hai.

**3. Use rename karke `fees.json` bana do.** Ab `fees.json` naam nayi file tak le jaata hai. Disk ye ek hi step me karti hai: usse pehle sabko purana register dikhta hai, uske baad naya, aur aadha kabhi nahi.

| Bijli kab gayi | `fees.json` | Kya bacha |
|---|---|---|
| write ke beech | purani, poori | aadhi file |
| rename se theek pehle | purani, poori | ek poori nayi file |
| rename ke baad | nayi, poori | kuch nahi |

**4. Bachi hui file ka kya?** Kuch nahi. Agla run use kabhi nahi padhta. Wo uske upar likh deta hai, kyunki naam hamesha wahi hai, aur rename use wahan se le jaata hai.

## Aam galtiyan

- **Pehle copy, phir usi file me likhna.** Copy numbers bacha leti hai, par `fees.json` khud phir bhi tootti hai, aur kisi ko dekhna padta hai aur copy wapas laani padti hai.
- **Rename se pehle purani file hatana.** `rename` khud purani file ki jagah le leta hai. `remove` ke saath ek pal aisa aata hai jab koi register hai hi nahi.
- **Bachi hui file se aage badhna.** Rename se theek pehle bijli gayi ho to wo padhi ja sakti hai, aur sahi dikhti hai. Par usme ek payment hai jiske save hone ki baat kisi ko batayi nahi gayi, aur Meera Nair use doosri baar likh deti hain.
- **Har baar naya naam.** Tab har baar bijli jaane par folder me ek file aur jud jaati hai.

## Kaam par

`npm` aur bahut se editors zaroori files aise hi save karte hain. Wahan do baatein pata honi chahiye:

- **Dono naam ek hi folder me.** Do disks ke beech rename nahi ho sakta: Node `EXDEV` throw karta hai. Tab sirf copy bachti hai, aur copy beech me toot sakti hai.
- **Asli disk text ko thodi der memory me rakhti hai.** Hamara `write` return hote hi poora ho chuka tha. Node ke apne `writeFile` ke saath `{ flush: true }` jodo: wo tab tak rukta hai jab tak text sach me disk par na aa jaaye. Agar sirf program rukta hai, bijli nahi jaati, to iski zaroorat nahi.

## Poora solution

[[code-tabs]]
