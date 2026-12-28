## Idea

Ek `img` do cheezein hai: ek **frame**, aur uske **andar ki picture**. Pehle saare frames ko ek jaisa shape do. Phir batao ki picture frame me kaise baithegi. Chehre ke liye "frame bharo, baaki kaat do" sahi hai. Logo ke liye "poora dikhao" sahi hai.

## Kadam-kadam

**1. Frame.** Width column se aati hai, height shape se:

```css
.face {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
}
```

`height: auto` zaroori hai. HTML me `height="600"` hai, jo height hi mani jaati hai, aur width aur height dono mil jaayein to `aspect-ratio` ke paas tay karne ko kuch nahi bachta.

**2. Frame me picture.** Ab frames barabar hain, par photos khinch kar baithi hain. Default `fill` hai, aur use shape ki parwah nahi:

```css
.face {
  object-fit: cover;
}
```

`cover` photo ko bas itna bada karta hai ki khaali jagah na bache, shape rakhta hai, aur jo bahar nikle use kaat deta hai.

**3. Kya bachana hai.** Kataai dono taraf barabar hoti hai, isliye lambi photo ka upar ka hissa jaata hai, aur sir wahin hai. `object-position` batata hai ki kaunsa hissa rahega:

```css
.face {
  object-position: top;
}
.face.at-left {
  object-position: left top;
}
```

`top` ka matlab hai left-right me beech, aur upar ka kinara. Chaudi photo sirf sides se katti hai, isliye Farida ke liye kaam `left` shabd karta hai.

**4. Logos.** Sponsor ka naam katna nahi chahiye:

```css
.logo {
  object-fit: contain;
}
```

`contain` logo ko utna bada karta hai jitne me wo poora dikhe. Bachi hui jagah me safed background dikhta hai.

## Aam galtiyan

- **Sirf frame.** `object-fit` ke bina Anjali chhoti aur chaudi ho jaati hai.
- **`cover`, par position nahi.** Zyadatar cards theek lagte hain, isliye galti aasani se chhoot jaati hai. Tenzin ka sir hi gayab hai.
- **Har `img` ke liye ek hi rule.** Tab logos bhi kat jaate hain, aur "Dhavala Milk" ke dono sire chale jaate hain.
- **Pixels me height.** `375px` ek hi column width ke liye sahi hai. Phone par frame patla aur ooncha ho jaata hai, aur coach ko ek patti milti hai.

## Jaan lo

- `scale-down` `contain` jaisa hai, par picture ko uske apne size se bada kabhi nahi karta.
- Logon ki photos har shape me aati hain. Position har photo ko dekh kar chuno. Alag case ke liye `at-left` jaisi class saaf hai aur padhne me aasan.
- Kataai sirf screen par hoti hai. Browser ab bhi poori photo load karta hai.

## Poora solution

[[code-tabs]]
