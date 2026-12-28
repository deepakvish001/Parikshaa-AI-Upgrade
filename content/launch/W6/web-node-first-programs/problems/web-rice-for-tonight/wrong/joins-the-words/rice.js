const students = process.argv[2];
const guests = process.argv[3] ?? 0;
const plates = students + guests;

console.log(`Plates: ${plates}`);
console.log(`Rice: ${plates * 150} g`);
