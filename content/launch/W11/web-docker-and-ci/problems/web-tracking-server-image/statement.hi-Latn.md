Ek courier company ka tracking server Bhopal me Asha ke laptop par achha chalta hai. Branches me nahi: har machine par alag Node hai. **Image** server, uske packages aur sahi Node ko ek hi tukde me har branch tak le jaati hai. **`Dockerfile` aur `.dockerignore` likho.** Folder ki files `project.js` me likhi hain.

- **Base:** official `node` image, aise version ke saath jo hilta nahi: do ya zyada numbers, jaise `22.12`.
- **Folder:** sab kuch `/app` me hai.
- **Packages:** image bante waqt `npm ci` inhe install karta hai. Sirf code badla ho to ye dobara install nahi hote.
- **Code:** poora. Har mahine naye folders aate hain, aur unke liye `Dockerfile` badalna na pade.
- **Port:** `4100` exposed hai.
- **Start:** `node` `server.js` chalata hai. Container rokne ke liye Docker us program ko signal bhejta hai jo sabse pehle shuru hua. Wo khud `node` hona chahiye, kyunki tab `server.js` din ki list save karta hai.
- **`.dockerignore`:** `node_modules`, `.git` aur `.env` laptop par hi rahte hain.

Yahan sach me kuch build nahi hota. `image.js` aapki do files padhta hai aur batata hai ki Docker unse kya banata, jaise:

```
packages: all
program: /app/server.js
stop signal goes to: node
```

`node image.js change server.js` batata hai ki sirf wo file badle to kya dobara banta hai. Kaun se Node versions sach me hain, ye reader nahi jaan sakta.
