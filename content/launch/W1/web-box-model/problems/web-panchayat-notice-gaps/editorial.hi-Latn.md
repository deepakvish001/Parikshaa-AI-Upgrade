## Idea

Upar-neeche ka margin kehta hai "doosron ko kam se kam itna door rakho". Do padosi 20px maangein, to 20px me dono khush hain. Isliye browser bada margin rakhta hai, jodta nahi. Ise **margin collapsing** kehte hain.

## Kadam-kadam

**1. Notices ke beech.** 20 aur 20 milkar 20 bante hain, 40 nahi. Jo gap chahiye wahi likho: `margin: 40px 0`. Ab 40 aur 40 milkar 40 bante hain.

**2. Kaagaz ke kinare.** Heading ka `margin-top: 24px` tha, par uske aur notice ke upari kinare ke beech kuch nahi tha. Isliye margin kaagaz se bahar aa gaya, aur clerk ko 24px kaagaz ki jagah notices ke beech 24px deewar dikhi. Padding box ki apni hoti hai, isliye wo bahar nahi ja sakti:

```css
.notice {
  margin: 40px 0;
  padding: 24px 28px;
}
```

**3. Kinaron se margins hatao.** Padding margins ko milne nahi deti, isliye ab wo sach me judte hain. Jo heading apna 24px rakhe, wo 48px neeche khadi hogi. Heading ko upar margin mat do, aur aakhri hisse ko neeche.

**4. Jagah sirf do cheezon ke beech do.** `+` wala rule pehle ya aakhri kinare ko kabhi nahi chhoota:

```css
.notice p + p,
.notice p + ul,
.notice ul + p {
  margin-top: 16px;
}
```

## Doosra tareeka

`display: flow-root` bina padding ke bhi children ke margins ko box ke andar rakhta hai. Ye tab kaam aata hai jab box ki apni padding nahi honi chahiye. Yahan bhi chalta hai, agar aakhri hisse ko neeche 24px mil jaaye.

## Aam galtiyan

- **Gap ko aadha karna.** Dono taraf `20px` dene se padosiyon ke beech 20px hi milta hai.
- **Padding aur margin saath me.** Dono dikhte hain, aur jagah double ho jaati hai.
- **Sirf `p:last-child`.** Kuch notices list par khatam hote hain.

Margins sirf upar-neeche collapse hote hain, left-right kabhi nahi. Flex ya grid container ke andar bhi items ke margins collapse nahi hote.

## Poora solution

[[code-tabs]]
