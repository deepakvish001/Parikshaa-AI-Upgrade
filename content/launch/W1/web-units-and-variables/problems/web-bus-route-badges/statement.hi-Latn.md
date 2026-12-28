Shivaji Depot par log apni bus colour se pehchaante hain, par naye web page par har route grey hai. Depot ko naya paint aazmana bhi pasand hai: button "Repaint route 7" class `.route-7` wali har cheez par `--route` ko doosri value deta hai. **`style.css` me har route ko property `--route` ke zariye colour do.** Baaki files pakki hain.

| Kahan | `--route` ki value |
|---|---|
| poora page | `#3d4a5c` |
| `.route-12` | `#0b6b4f` |
| `.route-7` | `#b3261e` |
| `.route-31` | `#1f4fa3` |

- Teen hisse ye colour lete hain: `.number` aur `.stripe` apne background me, `.link` apne text colour me.
- School special ki koi route class nahi hai, isliye wo page ka colour leta hai.
- `.connection` wali line batati hai ki bus kahan badalni hai. Wo ek route ke andar hai, par uski class **doosre** route ki hai. Uska number aur link usi doosre route ka colour lete hain, aas-paas chahe jo ho.
- Button dabane par route 7 ke saare hisse naye paint me aate hain, route 12 ke andar wali connection me bhi. Doosri baar dabane par red wapas aata hai.

Example: route 12 ke box me bada 12, line aur neeche ka link green hain. Usi box me chhota 7 aur uske paas ka link red hain.
