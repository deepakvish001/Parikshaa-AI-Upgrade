## The idea

`$inc` can add, but here the new number comes out of our own function: read, work out, write. In between, another pour may have changed the tank, and then our result is made from old milk. We do not stop the others. We **notice** it, and do our work again. The `version` in the document is there for that.

## Step by step

**1. Read the tank with its version.** Say version 7. `blend()` gives the new litres and fat, and the next version is 8.

**2. Write only if nobody was faster.** The version that we read goes into the filter:

```js
const { matchedCount } = await tanks.updateOne(
  { _id: id, version: tank.version },
  { $set: { ...blend(tank, milk), version: tank.version + 1 } },
);
```

One update of a document happens whole and alone. Of ten pours that all read version 7, exactly one finds version 7 still there and makes it 8. For the other nine the filter fits nothing: `matchedCount` is 0, and nothing is changed.

**3. Zero means: once more from the start.** Read again, blend again, write again. The loop goes round the whole work, the reading too. In every round at least one pour gets through, so 20 pours are done after 20 rounds at the latest.

This way is called **optimistic**: we expect no trouble and look only at the end. It suits work where two at once are rare.

## Another right way

MongoDB can do the sum itself, in one update with a pipeline: `[{ $set: { fat: …, litres: …, version: … } }]`. Then no second try is needed. But the rule stands in two places then, in `blend.js` and in the update, and a longer rule soon cannot be read any more.

## Common mistakes

- **The version is raised but not asked for.** It counts correctly, and the milk is lost all the same.
- **No second try**: an error for a counter that did nothing wrong.
- **Only the version is read again**, with the old blend: now the filter fits, and the other pour is written over.
- **Three tries and out.** Enough for three pours at once, not for 20. If you set a limit, set it by how many can come.
- **A queue in the program's memory.** It helps only as long as one server runs. The second one knows nothing of it; the version in the document is seen by all.

## The whole solution

[[code-tabs]]
