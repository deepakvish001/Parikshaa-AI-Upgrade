const LONG_ENOUGH = 30 * 24 * 60 * 60 * 1000;
const SPECIAL = ["unique", "sparse", "partialFilterExpression", "expireAfterSeconds"];

const isPlain = (index) => index.name !== "_id_" && !SPECIAL.some((option) => option in index);

/** Can `long` do all that `short` does? */
function standsIn(long, short) {
  const a = Object.entries(long.key);
  const b = Object.entries(short.key);
  if (b.length > a.length || b.some(([field], i) => a[i][0] !== field)) return false;
  return b.every(([, way], i) => way === a[i][1]) || b.every(([, way], i) => way === -a[i][1]);
}

export function spares(indexes, usage, now) {
  const use = new Map(usage.map((u) => [u.name, u.accesses]));
  const isUnused = ({ name }) => use.get(name).ops === 0 && now - use.get(name).since >= LONG_ENOUGH;

  const plain = indexes.filter(isPlain);
  const unused = plain.filter(isUnused);
  const left = plain.filter((index) => !unused.includes(index));

  const covered = left.filter((index) =>
    plain.some((other, j) => {
      if (index === other || !standsIn(other, index)) return false;
      return !standsIn(index, other) || j < plain.indexOf(index);
    }),
  );

  return [
    ...unused.map(({ name }) => ({ name, why: "unused" })),
    ...covered.map(({ name }) => ({ name, why: "covered" })),
  ];
}
