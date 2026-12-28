## Idea

Jo release sirf aage jaana jaanta hai, wo aadha release hai. Laut-ne ka raasta pehle socho, aur har step par poocho: yahan toota to kya chal raha hoga, aur kisko pata hoga ki pehle kya tha? Isse do baatein nikalti hain. Har image ka apna naam hamesha ke liye rahta hai, isliye lautna ek start hai, build nahi. Aur purane version ka naam server ko chhoone se pehle likh liya jaata hai.

## Ek-ek kadam

**1. Hamesha ka naam.** `latest` har build ke saath khisakta hai; kal koi nahi bata payega ki wo kya tha. Commit nahi khisakta. Ek hi line dono raaston ke liye kaafi hai:

```yaml
env:
  VERSION: ${{ inputs.version || github.sha }}
```

Push ke baad koi input nahi hota, isliye commit liya jaata hai.

**2. Chhoone se pehle poocho.** Step apna text ek file me likh kar aage deta hai:

```yaml
      - name: Remember what runs now
        id: before
        run: echo "version=$(./ops/running.sh)" >> "$GITHUB_OUTPUT"
```

`start.sh` ke baad yahi sawaal naye version ka naam batata.

**3. Build sirf push ke baad.** `if: github.event_name == 'push'` bas isi ek step par hai. Baaki sab dono raaston me ek jaisa hai, isliye doosra job nahi chahiye.

**4. Lautne ka raasta.**

```yaml
      - name: Put the old version back
        if: failure()
        run: ./ops/start.sh "${{ steps.before.outputs.version }}"
```

`failure()` se step red ke baad bhi chalta hai. Wo server ko theek karta hai, run ko nahi: run red hi rahta hai. Yahi hume chahiye. Build fail hua ho to wo wahi version shuru karta hai jo pehle se chal raha hai, aur kuch nahi badalta.

**5. Ek baar me ek.** `concurrency: release` is naam ke saare runs ko server par ek hi jagah deta hai. Agla intezaar karta hai, isliye uske sawaal "abhi kya chal raha hai?" ka jawab sach hota hai.

## Aam galtiyan

- **Purane version ke liye `github.event.before`.** Wo pichhla commit hai, wo version nahi jo chal raha tha. Lagataar do kharab raaton ke baad wo pehle kharab wale ko wapas laata hai.
- **`cancel-in-progress: true`.** Tests ke liye achha hai. Yahan wo run ko "start" aur "wapas laao" ke beech me rok sakta hai.
- **Sawaal par `continue-on-error`.** Purana version laut aata hai, run green hota hai, aur kisi ko khabar nahi hoti.

Interviewer ko batao ki isse kya nahi hota: naye version ne database badal diya ho to wo image ke saath wapas nahi jaata. Aisa badlav dono versions ke saath chalna chahiye.

## Poora solution

[[code-tabs]]
