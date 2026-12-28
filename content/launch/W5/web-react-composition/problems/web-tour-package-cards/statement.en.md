A tour office shows trips and rooms as cards. The page, `tours.jsx`, puts `Package` cards inside a `PackageGroup`, some deeper, in a box with a heading. **Write `package-group.jsx` and `package.jsx`** so that each group is one choice. The other files are fixed.

`group-context.js` gives you `GroupContext`. `<GroupContext value={…}>` shares a value with every part inside, however deep; `useContext(GroupContext)` reads it there.

- **A group** has the role `radiogroup`, named by its `label`. **A package** has a radio, named by its `title` alone, with its `hint` tied by `aria-describedby`.
- **The page owns the choice.** The package with the group's `value` is checked, and its card has the class `chosen`. A new choice calls `onChange` with the package's `value`; the page may refuse it.
- **A click anywhere on the card** chooses it. A `disabled` package has a disabled radio and the class `off`, and cannot be chosen.
- **Keys:** the down and up arrows choose the next and previous package, go round at the ends and skip a disabled one. Tab stops once in each group, at the chosen package.
- **Two groups** never disturb each other, even with the same `value` in both. No id is used twice.

Keep the cards' classes.

**Example.** Click Tea hills of Munnar: the plan says `Tea hills of Munnar, Plain room`. Start again: `Ooty by toy train, Plain room`.
