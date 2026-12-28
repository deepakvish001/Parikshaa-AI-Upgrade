const [students, guests = 0] = process.argv.slice(1);
const plates = Number(students) + Number(guests);

console.log(`Plates: ${plates}`);
console.log(`Rice: ${plates * 150} g`);
