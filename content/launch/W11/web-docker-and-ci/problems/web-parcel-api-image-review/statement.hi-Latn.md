Nagpur ke ek courier ki parcel API TypeScript me likhi hai: `npm run build`, dev packages ke saath, `src` se `dist` banata hai. Ye `Dockerfile` chalti hai. 40 branches me jaane se pehle Farah ne saat notes chhode. **`Dockerfile` aur `.dockerignore` badlo, taaki har note ka jawab ho.**

1. Ek stage me banao, doosri se chalao. Aakhri me sirf **production** packages, `dist` aur dono package files hon. Aur kuch nahi, purani layer me bhi nahi.
2. Install `npm ci` se. Sirf `src` badle to kisi bhi stage me packages dobara install na hon.
3. Chalne wali image me `NODE_ENV` `production` ho.
4. Server root ban kar na chale.
5. Andar koi secret nahi. `.env` baad me hatana kaafi nahi; `SMS_KEY` container shuru hote waqt di jaati hai, build me kabhi nahi.
6. Docker `unhealthy` kehta hai, jabki API jawab deti hai. Port `4300` par `/health` se aise program se poocho jo image me ho.
7. `.dockerignore`: har `node_modules`, `.git` aur `.env` bahar rahe, chahe kisi bhi folder me ho.

Pehle ki tarah port `4300` exposed hai, aur `node` `dist/server.js` chalata hai aur stop signal khud paata hai.

Sach me kuch build nahi hota: `image.js` aapki files padh kar batata hai ki Docker kya banata. `node image.js change src/server.ts` batata hai ki sirf wo file badle to kya dobara banta hai. Files `project.js` me hain; aage aur aayengi.
