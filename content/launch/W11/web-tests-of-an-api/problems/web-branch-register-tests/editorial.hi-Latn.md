## Sochne ka tareeka

Test kehta hai: "is shuruaat se, ye request wo jawab deti hai". Diye hue tests ne apni shuruaat kabhi chuni hi nahi. `data` me jo pada tha wahi le liya: pehle run me teen branches, aur doosre me wo jo pehla run chhod gaya. Isliye unhe aaj ki branches chahiye, ek doosre ki zaroorat hai, aur wo office ke apne register me likhte hain.

Test ko apni shuruaat khud laani chahiye. Files rakhne wale code ke liye wo ek khaali folder hai. Database wale code ke liye wo ek **test database** hai: asli jaisa hi, par doosre naam ka, aur khaali.

## Har test ka apna folder

```js
beforeEach(async () => {
  folder = await mkdtemp(join(tmpdir(), "branches-"));
});

afterEach(() => rm(folder, { recursive: true }));
```

`mkdtemp` naya folder banata hai aur tumhare diye naam ke baad kuch letters jod deta hai, isliye ek saath chalte do runs takraate nahi. `afterEach` red test ke baad bhi chalta hai. Test ki aakhri line par safai karna kaafi nahi: fail hua `assert` wahan tak pahunchta hi nahi.

Ye isliye chalta hai ki `openRegister` ko **bataya** jaata hai ki kaunsa folder lena hai. `"data"` agar `register.js` ke andar likha hota, to koi test usse bach nahi paata.

## Kya wo sach me likha gaya?

App chalte waqt memory se jawab deta hai. Jo register kabhi save nahi karta, wo din bhar wahi jawab deta hai, aur agli subah khaali hota hai. Ise dekhne ke liye usi folder par use dobara kholo aur doosre app se poocho:

```js
const today = await openOffice(t);
assert.deepEqual(await today.list(), ["NGP-8 Umred"]);
```

Delete ke liye bhi yahi chahiye. Sirf jodna save ho, to delete ki hui branch agle din wapas aa jaati hai.

## Aam galtiyan

- **Poori file ke liye ek naya folder.** `data` bach gaya, par doosra test ab bhi wahin se shuru hota hai jahan pehle ne chhoda. Pehla test hatao, to baaki red ho jaate hain.
- **`data` me kaam karke safai kar dena.** Tab tak theek chalta hai jab tak koi test beech me fail na ho, ya office ek aur branch na khole.
- **Sahi order me jodna.** `NGP-3`, phir `NGP-7`: jodne ke order wali list bhi sorted dikhti hai. Ulte-pulte order me jodo, aur compare karne se pehle sort mat karo.

## Poora solution

[[code-tabs]]
