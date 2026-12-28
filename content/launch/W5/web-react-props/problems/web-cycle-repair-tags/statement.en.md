At Bittu cycle repair a tag hangs on every cycle that is ready. Bittu is in a hurry, so he does not always write down the work or the charge, and those tags stay half empty. **Change the component `RepairTag` in `repair-tag.jsx` so that no tag has a gap.** The file that uses it, `cycle-shop.jsx`, is given.

Each tag gets the prop `owner`, and it may get `work` and `charge`. Keep the tags with their classes, and show in them:

- `owner`: the name
- `work`: the work. If it is not given, show `General service`.
- `charge`: the rupees, like `₹40`. If it is not given, show `₹80`. A charge of 0 is given: that repair is free, and the tag shows `₹0`.

There is a short way to write this. You can take the props apart in the brackets of the function: with `function Bag({ colour, size = "M" })` you write `{colour}`, not `{props.colour}`. The value after `=` is used when the parent does not give that prop.

The buttons **Today** and **Tomorrow** choose the cycles. They are given and work.

**Example.** `<RepairTag owner="Imran" work="Brake wires" />` has no charge, so the tag shows `Imran`, `Brake wires` and `₹80`.
