const GRAMS_PER_PLATE = 150;

const [students, guests = "0"] = process.argv.slice(2);
const plates = Number(students) + Number(guests);

console.log(`Plates: ${plates}`);
console.log(`Rice: ${plates * GRAMS_PER_PLATE} g`);
