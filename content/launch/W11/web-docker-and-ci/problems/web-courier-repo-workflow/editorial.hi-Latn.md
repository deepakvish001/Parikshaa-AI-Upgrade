## Idea

Workflow teen sawaalon ka jawab hai. Kab shuru hoga? Kis machine par? Kaunse steps, ek ke baad ek? Machine har baar nayi hoti hai aur use kuch nahi pata: na code, na packages, na aapka Node. Isliye har step wo banata hai jo agle ko chahiye. Order isi se mil jaata hai.

## Ek-ek kadam

**1. Kab.** `on` ek map hai, har event ke liye ek entry:

```yaml
on:
  push:
    branches: [main]
  pull_request:
```

`pull_request` ke neeche kuch nahi hai: koi filter nahi, isliye har pull request ginti hai. Colon rahta hai, kyunki ye bhi baaki jaisi hi ek key hai. Uske neeche `branches` likhte to matlab hota wo branch **jisme** change jaana chahta hai.

**2. Machine taiyar hoti hai.** `actions/checkout` code laata hai. `actions/setup-node` sahi Node laata hai, wahi jo server par hai. `npm ci` bilkul `package-lock.json` wale versions leta hai, jabki `npm install` naye bhi le sakta hai.

**3. Jaanch.** Ek command, ek step:

```yaml
      - name: Types
        run: npm run types
      - name: Tests
        run: npm test
```

"Red ho to ruko" kahin likhna nahi padta. Jo command 0 ke alawa kisi exit code se khatam ho, uska step red hota hai, aur step tabhi chalta hai jab usse pehle sab green ho. Jaldi hone wali jaanch pehle rakho, taaki galti jaldi pata chale.

## Ek baar red dekho

Jo jaanch kabhi red nahi hui, usne kuch saabit nahi kiya. Khel kar dekho: `node ci.js push main "npm run types"`. Phir list dekho. Kaunsa step red hai, aur uske baad kya skip hua?

## Aam galtiyan

- **Saari commands ek `run: |` me.** Rukta sahi jagah hai, par list bas itna kehti hai ki "Checks" red hai. Aage jaanne ke liye log padhna padta hai.
- **`continue-on-error: true`, ya `|| true`, "jab tak types saaf na ho jaayein".** Uske baad run green hi rahta hai, types kuch bhi kahein, aur koi dobara nahi dekhta.
- **`on: [push, pull_request]`.** Tab jis branch ka pull request khula hai, uske har push par sab kuch do baar chalta hai.
- **Tabs.** YAML unhe mana kar deta hai.

Kaam par ek switch aur hota hai. Repository ki settings me `main` ke liye rule ho sakta hai ki merge se pehle ye job green ho. Uske bina red cross sirf ek salaah hai.

## Poora solution

[[code-tabs]]
