**Make the component `NameTag` in `name-tag.tsx` find the right place for a gate's name tag on a map.** Now the tag often sticks out of the map. The other files are fixed. Keep the class `tag` and both texts.

`NameTag` gets the `gate`. Its `x` and `y` are percent of the map. `GAP` (12 px) and `EDGE` (8 px) are in `fort.ts`.

- The tag stands above the gate, `GAP` away, with its middle over the gate.
- It keeps at least `EDGE` free to the left and the right side of the map. Near a side it moves over, only as far as it must.
- If less than `EDGE` would stay free above the tag, it opens below the gate, `GAP` away.
- The size of the tag follows from its text.
- **Nobody may see the tag on its way.** From its first picture at a new gate it is right: not missing, not outside, not moved later. A camera counts mistakes.

The window keeps its size. Submit does not pass with a type error.

**Example.** The guide walks to Sagar Darwaza, near the right side. The tag stands above the gate, 8 px from the side, and the camera says `Bad pictures: 0`.
