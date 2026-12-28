Hubballi me parcel server ko naya version raat me milta hai. Is mahine do baar wo shuru to hua, par kabhi ready nahi hua. Dono baar Girish ko neend se uthaya gaya, aur kisi ko pata nahi tha ki pehle kaunsa version chal raha tha. **`release.yml` dobara likho**, taaki raat apna khayal khud rakhe.

Code ke saath chaar scripts hain. `NAME` ek version ka naam hai:

| Script | Kya karta hai |
|---|---|
| `./ops/build.sh NAME` | code ki image banata hai aur is naam se store me rakhta hai |
| `./ops/start.sh NAME` | jo version chal raha hai uski jagah wo image shuru karta hai. Store me na ho to script fail hota hai aur kuch nahi badalta |
| `./ops/ready.sh` | ek minute tak `/ready` poochta hai, aur chalta hua version ready na ho to fail hota hai |
| `./ops/running.sh` | chalte hue version ka naam print karta hai |

1. **`main` par push** ek image banata hai, jiska naam uska commit hai (`github.sha`), use shuru karta hai aur dekhta hai ki wo ready ho. Kisi doosri branch par push na kuch build karta hai, na badalta hai.
2. **Haath se**, `workflow_dispatch` aur zaroori input `version` ke saath, koi purane version par lautta hai. Wo store se shuru hota hai aur use bhi ready hona hai. Kuch build nahi hota.
3. **Shuru kiya hua version ready na ho**, dono me se kisi bhi raaste se, to pehle wala version phir se shuru hota hai. Run tab bhi red hota hai, taaki subah koi dekhe.
4. **Build fail ho** to run red hota hai aur server par wahi version rahta hai.
5. **Ek hi pal me do events:** doosra tab tak rukta hai jab tak pehla khatam na ho. Dono me se koi beech me nahi kata jaata.

Yahan sach me kuch nahi chalta. `project.js` me chaar raatein hain: `good`, `bad`, `back` aur `busy`. `node night.js bad` unme se ek khelta hai aur end me aisi lines aati hain:

```
push 8d2f6b1: red
running: 3c9e0a7, ready
```
