Galti se delete hui recipe thodi der ke liye wapas milni chahiye. **`script.js` likho.** Baaki files pakki hain. `time.js` me `SHOW_MS` 8000 ms hai. Button `5 seconds later` page ki ghadi ko aage badhata hai.

**`Delete`** us `<li>` ko turant hatata hai, aur focus `#title` par jaata hai. `#message` kehta hai `Dal dhokli deleted` (us recipe ka naam), aur `#actions` apne do buttons ke saath dikhta hai.

**Ek baar me ek message**

- Koi message dikh raha ho to naya intezaar karta hai. Message usi order me aate hain jisme delete hue.
- Har message `SHOW_MS` tak rukta hai. Phir agla turant aata hai, apne poore samay ke saath.
- Koi message na bache to `#message` khaali hai aur `#actions` `hidden` hai.

**Samay ruk jaata hai** jab pointer `#box` par ho **ya** focus uske andar ho, us message ke liye bhi jo ruke hue pointer ke neeche aata hai. Jab dono hat jaayein, message ko phir poora `SHOW_MS` milta hai.

**Do buttons** us message par kaam karte hain jo dikh raha hai, aur wo phir chala jaata hai:

| Button | Kya karta hai | Focus kahan jaata hai |
|---|---|---|
| `Undo` | row wapas rakhta hai | us row ke `Delete` button par |
| `Close` | recipe deleted rehti hai | `#title` par |

- "Wapas" ka matlab hai list ka pehla order, tab bhi jab is beech doosri rows delete hui hon.
- Message chala gaya to uska delete ab undo nahi ho sakta.

**Example.** `Dal dhokli` delete karo, phir `Aam ka achaar`. `Undo` `Dal dhokli` ko `Gajar halwa` aur `Methi thepla` ke beech wapas rakhta hai, aur `Aam ka achaar deleted` aata hai.
