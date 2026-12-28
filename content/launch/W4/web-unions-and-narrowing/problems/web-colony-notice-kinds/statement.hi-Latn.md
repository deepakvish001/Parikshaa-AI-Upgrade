Kisi ne `notices.ts` me notice ka chautha kind jod diya, `postponed`. Notice padhne wale dono functions ko iska pata hi nahi: board ab paise maangta hai, `Tank cleaning: pay ₹undefined`, aur us notice ko galat jagah taangta hai. **`text.ts` me `text` aur `urgency.ts` me `urgency` theek karo.** Baaki files fixed hain.

| `kind` | `text` deta hai | `urgency` deta hai |
|---|---|---|
| `postponed` | `Tank cleaning: moved to Friday` | `1` |
| `repair` | `Lift 2: closed for 3 h` | `2` |
| `meeting` | `Yearly meeting: Sunday, in the hall` | `3` |
| `dues` | `Parking fee: pay ₹450` | `4` |

- Jab tak naya din tay nahi hota, `newDay` nahi hota. Tab text hai `Holi lunch: put off, no new day yet`.
- **Agla naya kind chupke se nikalna nahi chahiye.** `guard.ts` me function `unreachable` hai. Dono functions me chaaron kinds sambhalo aur ant me `unreachable(notice)` ko call karo. Koi kind chhoot gaya to compiler wahin uska naam bataata hai.

**Types sahi baithne chahiye.** Jab tak type error hai, Submit pass nahi hota. `any`, `as` ya `@ts-` comment mat likho.

**Example.** A wing ka board upar se ye dikhata hai: `Tank cleaning: moved to Friday`, `Lift 2: closed for 3 h`, `Yearly meeting: Sunday, in the hall`, `Parking fee: pay ₹450`.
