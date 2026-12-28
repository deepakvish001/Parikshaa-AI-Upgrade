## Idea

Yahan do kaam hain, aur dono par barabar bharosa nahi kiya ja sakta. Tests aisa code chalate hain jo kisi ne bhi likha ho sakta hai, pull request me bhi. Deploy ke haath me live server ki key hai. Isliye do jobs bante hain: pehla hamesha chalta hai aur koi secret nahi jaanta, doosra kabhi-kabhi chalta hai, aur pehle ke baad hi.

## Ek-ek kadam

**1. Tests ke saath database.** Service ek container hai jise GitHub aapke steps se pehle shuru karta hai aur baad me phenk deta hai:

```yaml
    services:
      mongo:
        image: mongo:8
        ports:
          - 27017:27017
```

Aapke steps seedhe machine par chalte hain, container me nahi. Unke liye database `localhost` par hai, aur wo bhi sirf isliye ki `ports` raasta kholta hai: left me machine ka port, right me container ka. `mongo` naam address ki tarah tabhi chalta hai jab job khud container me ho. Address `env` se do, taaki laptop par wahi tests doosre address ke saath chal sakein.

**2. Doosra job.** `needs: tests` use rokta hai, aur tests red hon to use skip kar deta hai. Use nayi machine milti hai, isliye code aur `npm ci` dobara chahiye.

**3. Deploy kaun kar sakta hai?**

```yaml
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
```

`success()` likhna zaroori nahi: jab tak aapke `if` me koi status function nahi hai, GitHub use khud jod deta hai. `always()` likh doge to red tests kisi ko nahi rokenge.

**4. Key.** `${{ secrets.DEPLOY_KEY }}` store se padhta hai. `env` kahan likha hai, isi se tay hota hai ki key kaun dekhega. Step ke neeche ho to sirf wahi step. Job ke neeche ho to `npm ci` bhi, aur wo aise saikdon packages ke scripts chala sakta hai jo aapne kabhi nahi padhe.

## Aam galtiyan

- **`contains(github.ref, 'main')`.** Tab `main-gate-page` branch bhi deploy ho jaati hai. Poora naam compare karo.
- **Key ka `echo`, "bas dekhne ke liye".** GitHub uski jagah `***` rakhta hai, par tabhi tak jab wo akshar-akshar waisi hi likhi ho. Base64 me badal do to sabke saamne padhi hoti hai.
- **`ports` bhool jaana.** Database chalta hai, par `localhost` par koi jawab nahi deta.

Kaam par do cheezein aur jodo. Service ke `options` me health check steps ko tab tak rokta hai jab tak database jawab na de. Aur `concurrency` group do deploys ko aapas me takraane nahi deta.

## Poora solution

[[code-tabs]]
