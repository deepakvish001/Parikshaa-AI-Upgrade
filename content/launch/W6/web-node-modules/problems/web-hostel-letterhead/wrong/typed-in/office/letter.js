import { people } from "./people.js";

const [key, text] = process.argv.slice(2);

const letterhead = "Sarayu Hostel\n14 River Road, Nashik 422001";
console.log(letterhead);
console.log("");
console.log(`To: ${people[key] ?? key}`);
console.log(text);
