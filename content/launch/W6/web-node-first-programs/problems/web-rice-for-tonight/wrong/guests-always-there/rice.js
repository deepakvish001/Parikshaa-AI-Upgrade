const students = Number(process.argv[2]);
const guests = Number(process.argv[3]);
const plates = students + guests;

console.log(`Plates: ${plates}`);
console.log(`Rice: ${plates * 150} g`);
