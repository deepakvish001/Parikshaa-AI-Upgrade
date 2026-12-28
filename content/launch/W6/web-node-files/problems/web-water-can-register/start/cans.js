const [block, count] = process.argv.slice(2);
const cans = Number(count);

const taken = {};
taken[block] = cans;

console.log(`Block ${block}: ${taken[block]}`);
