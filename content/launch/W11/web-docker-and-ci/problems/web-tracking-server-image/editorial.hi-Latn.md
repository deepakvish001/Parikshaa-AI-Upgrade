## Idea

`Dockerfile` steps ki list hai, aur Docker har step ka result sambhal kar rakhta hai. Agli build me wo upar se rakhe hue results leta jaata hai, jab tak aisa step na aaye jiski files badli hon. Wahan se aage sab dobara karta hai. Isliye har line se poocho: ye kitni baar badalti hai? Jo kam badalta hai wo upar, jo roz badalta hai wo neeche.

## Ek-ek kadam

**1. Base jo khadi rahe.** `node:latest` aur `node:22` aise naam hain jo nayi image par khisak jaate hain. `node:22.12-slim` ke saath agle mahine ki build bhi usi Node se shuru hoti hai. `slim` wahi Node hai, bas extra programs kam hain.

**2. Pehle sirf package files, phir install.**

```dockerfile
COPY package.json package-lock.json ./
RUN npm ci
```

`npm ci` ko dono files chahiye, aur wo wahi install karta hai jo lock file kehti hai. Usne abhi `server.js` dekha hi nahi, isliye wahan ka badlav ise chhed nahi sakta.

**3. Phir code.** `COPY . .` poora folder leta hai, agle mahine wala bhi. Isi wajah se `.dockerignore` chahiye: uske bina laptop ka `node_modules` taaze packages ke upar aa jaata, aur `.env` har branch tak chala jaata.

**4. Start ek list me.**

```dockerfile
CMD ["node", "server.js"]
```

`CMD node server.js` pehle `/bin/sh` shuru karta hai, aur shell `node` ko. Stop signal, `SIGTERM`, shell ko jaata hai, aur zaroori nahi ki wo use aage de. Das second baad Docker sab kuch maar deta hai, aur din ki list gayi. `["npm", "start"]` me isi tarah npm beech me khada hota hai.

Container ka pehla program hone par `node` ko signal sunna bhi padta hai: `process.on("SIGTERM", …)`. Uske bina un das second tak kuch nahi hota.

## Aam galtiyan

- **List me single quotes.** `['node', 'server.js']` JSON nahi hai. Docker ise shell ke liye text maan leta hai.
- **Step ke peeche `#`.** Comment ko apni alag line chahiye.
- **`EXPOSE` ko port kholna samajhna.** Ye logon ke liye ek note hai. Port start par khulta hai: `docker run -p 4100:4100`.

## Poora solution

[[code-tabs]]
