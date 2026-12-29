**Har aane wali booking par Cancel button lagao aur `cancelBooking` poora karo** taaki donors sirf apni booking cancel kar sakein, kisi aur ki nahi.

**`app/page.tsx` me** har aane wali booking ko ek button **Cancel** do. Uske accessible name me time bhi ho, jaise `Cancel Sunday 16:00`, taaki screen reader ke liye do buttons ek jaise na hon. Jis booking ka khoon diya ja chuka (`given`), uska button nahi hota, uski jagah text `Given, thank you` hota hai.

**`app/actions.ts` me** `cancelBooking(id)` poora karo. Ye `removeBooking(id)` se booking hatata hai, aur page ki list turant sahi ho jaati hai, page dobara load hue bina. Lekin ye tabhi hota hai jab

- koi enter kar chuka ho: `currentDonor()` naam deta hai, ya `null`;
- booking ho, aur **usi insaan ki apni** ho;
- uska khoon abhi diya na gaya ho.

Warna kuch nahi badalta.

Try karne ke liye teen pages hain. `/enter` par tum Asha ya Ravi bante ho, ya bahar jaate ho. `/board` har booking dikhata hai. `/old-link` ek anjaan insaan ki jagah hai: tum jo bhi ho, wo tumhara likha koi bhi number tumhare action ko bhejta hai.

**Example.** Asha bankar enter karo aur `Cancel Sunday 16:00` dabao: ek booking bachti hai. Ravi bankar enter karo, `/old-link` kholo aur `1` bhejo, jo Asha ki hai: `/board` par kuch nahi badla.
