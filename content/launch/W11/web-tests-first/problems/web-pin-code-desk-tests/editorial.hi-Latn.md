## Sochne ka tareeka

Inkaar bhi ek jawab hai, aur use bhi baaki jawabon jaisa test chahiye. Par aise test me ek jaal hai: wo us cheez ke baare me hai jo **honi** chahiye. Error aaye hi nahi, to test ko dikhna chahiye ki kuch nahi aaya.

## Error jo throw hota hai

`assert.throws` ko ek **function** do, taaki call wo khud kare aur error pakad le:

```js
assert.throws(() => cleanPin("46200"), { code: "BAD_PIN" });
```

`() =>` ke bina error `assert.throws` ke shuru hone se pehle hi nikal jaata hai. Doosra argument batata hai ki kaunsa error chahiye. Uske bina koi bhi error chalega, code ke andar ki typing mistake bhi.

## Promise jo reject hota hai

```js
test("a pin code without a branch is refused", async () => {
  await assert.rejects(() => findBranch("781001"), { code: "NO_BRANCH" });
});
```

`assert.rejects` khud ek promise deta hai. `await` ho to test faisle ka intezaar karta hai. Sahi jawabon ke liye pehle branch ko `await` karo, phir compare karo.

## Tests jo hamesha green rehte hain

Ye test jaise dikhte hain, par mushkil se hi fail hote hain:

```js
assert.ok(findBranch("462001"));

try {
  await findBranch("781001");
} catch (error) {
  assert.equal(error.code, "NO_BRANCH");
}
```

Pehla promise ko dekhta hai, branch ko nahi. Promise ek object hai, aur har object true hota hai. Doosre me kuch throw na ho to `catch` chalta hi nahi, aur test aaram se khatam ho jaata hai.

Aur `await` ke bina `assert.rejects(…)`? Report us test ko `ok` kehti hai. Jaanch baad me fail ho to Node 22 dekh leta hai ki ek error kisi ne nahi pakda, aur program ko exit code `1` se khatam karta hai. Tum bach gaye, par report me ab bhi `fail 0` hota hai, bas ek note jud jaata hai. `await` likho.

**Ilaaj:** har naye test ko ek baar red dekho. Thodi der ke liye galat `code` ki ummeed likho. Test green hi rahe to wo kuch test nahi karta.

## Aam galtiyan

- **Koi bhi error chalega.** `{ code: … }` ke bina test tab bhi green hai jab anjaan pin code ko `"BAD_PIN"` keh kar mana kiya jaaye.
- **Message compare karna.** Words sudhare aur translate kiye jaate hain. Jo pakka hai, yaani `code`, sirf wahi jaancho.
- **Sabke liye ek hi galat text.** Chhota, lamba, letter wala aur aage `0` wala: galat hone ke ye chaar tareeke hain.

## Poora solution

[[code-tabs]]
