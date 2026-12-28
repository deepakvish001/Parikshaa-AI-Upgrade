Thursday ko Nikhil ne apne laptop se, haath se, Satara ke live server par naya version daal diya. Ek test red tha, use jaldi thi, aur shaam tak koi apna parcel track nahi kar paaya. Ab se ye kaam GitHub karega. **`ci.yml` poori karo.** Abhi wo bas tests chalane ki koshish karti hai, aur wo red hain.

| Command | Code aur `npm ci` ke alawa use kya chahiye |
|---|---|
| `npm test` | ek MongoDB, us address par jo `MONGO_URL` me hai |
| `npm run deploy` | server ki key, `DEPLOY_KEY` me; ye code ko live server par daalta hai |

- **Tests** har branch ke har push par, aur har pull request par chalte hain.
- **Database** job ki ek service hai, `mongo:8` image se bani, kyunki live server par version 8 hai. Apne container me MongoDB port `27017` par sunta hai.
- **Deploy** sirf tab jab kisi ne `main` par push kiya ho, aur sirf tab jab tests green hon. Pull request kabhi deploy nahi karta.
- Deploy galat ho jaaye to poora run red hota hai.
- **Key** GitHub ke secrets ke store me `DEPLOY_KEY` naam se rakhi hai. File me wo kabhi nahi likhi hoti. Use sirf `npm run deploy` padh sake: koi doosri command nahi, koi action nahi, aur log bhi nahi.

Yahan sach me kuch nahi chalta. `ci.js` aapki file padh kar print karta hai ki GitHub kya karega:

```
node ci.js push new-page
node ci.js push main "npm test"
```

Doosri line wo din khelti hai jab `npm test` red hai. Uske end me `live server: as before` jaisi lines aati hain.
