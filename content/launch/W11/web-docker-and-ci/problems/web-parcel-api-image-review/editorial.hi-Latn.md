## Idea

Image har step ke saath badhti hai, aur usme se kuch bhi kabhi jaata nahi. `RUN rm .env` file ko sirf sabse nayi layer me chhupata hai; neeche ki layer me use har wo aadmi padh sakta hai jiske paas image hai. Isliye safai mat karo. Saaf image se naya shuru karo, aur sirf wahi saath le jao jo server ko chahiye.

## Ek-ek kadam

**1. Build stage** jitni bhaari ho, chalega. Usme compiler, sources aur dev packages hain, aur inme se kuch bheja nahi jaata:

```dockerfile
FROM node:22.14-slim AS build
```

**2. Aakhri stage** khaali folder se shuru hoti hai. Pehle packages, development wale chhod kar, aur uske baad hi result:

```dockerfile
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
```

Yahan bhi order matter karta hai. `dist` code ki har line ke saath badalta hai, aur jo uske neeche hai wo dobara hota hai.

**3. Variables aur user** nayi stage me saath nahi aate, isliye inhe aakhri stage me set karo. Build stage me `ENV NODE_ENV=production` to nuksaan karega: `npm ci` compiler ko hi chhod dega. `node` image me `node` naam ka user pehle se hai. `USER` install ke baad hai, kyunki `/app` root ka hai.

**4. Secrets.** `ENV` image me rah jaata hai, aur `ARG` ki value uski history me padhi ja sakti hai. Key start par do: `docker run --env-file office.env`. Agar build ko hi secret chahiye, to `RUN --mount=type=secret` use sirf ek step ko dikhata hai.

**5. Health check** container ke andar chalta hai. `slim` me `curl` nahi hai, isliye har sawaal fail hua. `node` zaroor hai. Sab theek ho to command 0 par khatam ho, warna 1 par. Isliye `r.ok` bhi dekho, sirf ye nahi ki jawab aaya.

**6. `.dockerignore`** patterns ko sabse upar ke folder se padhta hai. `.env` matlab sirf upar wali; `**/.env` matlab har ek.

## Aam galtiyan

- **`COPY --from=build /app ./`.** Stages do hain, par sab kuch wapas andar aa gaya.
- **Usi stage me `npm prune --omit=dev`.** Dev packages neeche ki layer me rah jaate hain. Build stage me ye theek hai, agar aap phir `node_modules` wahin se copy karo.

## Poora solution

[[code-tabs]]
