## Idea

Collection apne documents par ek hi shape nahi thopta, isliye sab kuch ek raat me badalna zaroori nahi. Teen chhote rules se shop chalti rehti hai: **dono padho, sirf naya likho, baaki thoda-thoda badlo**. Field `v` batati hai ki document kis shape me hai, isliye andaaza nahi lagana padta.

## Ek-ek kadam

**1. Padhne ka ek hi darwaza.** `show` koi bhi document leta hai aur naya shape deta hai. Baaki poora program ek hi shape jaanta hai.

**2. Dono maango.** Purane job me `gadget.kind` hai hi nahi, isliye uski search me wo job nahi milta, aur koi error bhi nahi aata. `$or` se maango: jo naye shape me fit ho, ya jo bhi purana ho. Purane jobs phir program me padhe aur chhaante jaate hain.

**3. Darwaze par jaancho.** Mixer aur phone ek collection me hain kyunki unki list saath banti hai. `kind` batata hai ki kaun-si fields honi chahiye, isliye likhne se pehle unhe jaancho. Collection par validator yahi rule har program ke liye rakh sakta hai.

**4. Shart ke saath move.** Tumhare padhne aur likhne ke beech koi job badal chuka ho sakta hai. Isliye update khud poochta hai ki job abhi bhi purana hai ya nahi:

```js
jobs.updateOne({ _id: job._id, v: { $exists: false } }, { $set: { v: 2, customer, gadget }, $unset: { item: "" } });
```

Koi aur pehle pahunch gaya, to ye kuch match nahi karta aur koi nuksaan nahi hota. Isiliye do moves ek saath chal sakte hain, aur beech me ruka move bas phir se shuru ho sakta hai. `$set` `note` ko bhi nahi chhedta.

**5. Badla hua phone** yahi kadam use karta hai: is ek job ko naya banao, phir field badlo. Jin jobs par kaam hota hai wo khud naye hote jaate hain.

**6. Jo padha na jaaye** wo rehta hai, aur gina jaata hai. Move usse aage badhta hai, jab tak `limit` poori na ho.

## Ye kab sahi hai?

| Tareeka | Kab sahi |
|---|---|
| kuch waqt tak dono shapes | shop khuli rehni hai, ya documents bahut zyada hain |
| raat me sabka ek hi update | documents kam hain aur thodi der rukna chalta hai |
| hamesha dono shapes | lagbhag kabhi nahi: har nayi query ko dono pata hone chahiye |

Har list ke liye saare purane jobs padhna mehnga hai jab wo bahut hon. Har move ke saath ye sasta hota hai, aur `left: 0` par purane shape ka code hataya ja sakta hai.

## Aam galtiyan

- Pehle padha hua **poora document wapas likhna**.
- **Search par `limit`**: na padhe jaane wale jobs har baar use bhar dete hain.
- **`item` phenk dena**, isse pehle ki koi use padh paaye.

## Poora solution

[[code-tabs]]
