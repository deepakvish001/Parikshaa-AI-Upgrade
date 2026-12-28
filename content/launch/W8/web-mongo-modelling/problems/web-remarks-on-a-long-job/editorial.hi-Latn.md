## Idea

Document ke andar list tab tak achhi hai jab tak uska **koi ant ho**. Card ki kharabiyon ka ant hai, remarks ka nahi. Har remark document ko bada karega, aur job padhne wala har koi sabki keemat dega, wo board bhi jo teen dikhata hai.

Isliye aise baanto ki **kaun kya padhta hai**. Board aakhri teen aur ek number padhta hai: ye job me rehte hain. Baaki kabhi-kabhi padhe jaate hain, ek-ek page: har remark `remarks` me apna alag document hai. Sabse naye teen dono jagah hain, jaan-boojhkar.

## Ek-ek kadam

**1. Job ke liye ek command.** Wo ginti badhata hai, remark aage rakhta hai, list kaat-ta hai, aur job wapas deta hai:

```js
{ $inc: { remarkCount: 1 }, $push: { lastRemarks: { $each: [{ by, text }], $position: 0, $slice: 3 } } }
```

`$slice: 3` pehle teen rakhta hai, `$slice: -3` aakhri teen. Naya sabse aage ho to pehle teen sahi hain.

**2. Nayi ginti hi number hai.** Ek document ko ek samay me ek hi command badalta hai, isliye das logon ko das alag ginti milti hain. `countDocuments` se ginkar ek jodne me ek gap rehta hai, jisme koi aur bhi wahi ginti gin leta hai.

**3. Phir remark likho**, usi `n` ke saath.

**4. Page ek number se padho.** `n` jo `before` se chhota ho, bade se chhote, paanch. `skip` naya remark aate hi khisak jaata hai. Asli shop me iske liye `{ job: 1, n: -1 }` par index chahiye.

## Program beech me ruk jaaye to?

Yahan do writes hain. Pehle ke baad program band ho jaaye, to board wo remark dikhata hai jo `remarks` me nahi hai, aur uska number khaali rehta hai. Ulta order bhi behtar nahi: ginti ke bina number hi nahi hota. Remarks ke liye kai shops itna chhota risk le leti hain. Jahan ye nahi hona chahiye, wahan dono writes ek **transaction** me jaate hain, jo aage ka chapter hai.

## Ye kab theek hai?

| Case | Shape |
|---|---|
| list ka ant hai, aur apne owner ke saath padhi jaati hai | sab andar |
| ant nahi, aur kuch har waqt dikhte hain | sabse naye andar, saare bahar |
| ant nahi, aur owner ke saath kabhi nahi dikhte | sirf bahar, shayad ek ginti |

## Aam galtiyan

- **Padhte waqt kaatna.** Jawab chhota hai, par document phir bhi badhta hai.
- **Chhote se bada sort karke `limit(5)`.** Isse sabse purane paanch milte hain, sabse paas ke nahi.
- **Har baar padhte waqt ginna.** Board har job ke liye ek baar poochega.

## Poora solution

[[code-tabs]]
