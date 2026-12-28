export interface Person {
  name: string;
  street: string;
  /** Five digits, no two alike. */
  number: number;
}

const first = "Aarti Abdul Ajay Amrit Anjali Arjun Asha Bala Bharat Charu Daniel Deepa Devika Farah Farhan Gauri Gopal Harpreet Hema Imran Irfan Jaya John Kabir Kavita Kiran Lakshmi Leela Madhu Manoj Meera Mohan Nadia Naveen Neha Omkar Pooja Prakash Rahul Rekha Rita Salim Sanjay Seema Shyam Sunita Tara Usha Vikram Zoya".split(" ");
const last = "Agarwal Banerjee Bose Chauhan Das Desai Fernandes Gill Gupta Iyer Jadhav Joshi Khan Kulkarni Mathew Menon Mishra Naidu Nair Pandey Patel Pillai Qureshi Rao Reddy Sharma Sheikh Singh Thomas Yadav".split(" ");
const streets = ["Station Road", "Temple Street", "Mill Lane", "Lake View", "Old Bazaar", "School Road", "Ferry Ghat"];

/** Everyone in town: each first name with each last name. */
export const people: readonly Person[] = first.flatMap((a, i) =>
  last.map((b, j) => {
    const place = i * last.length + j;
    return { name: `${a} ${b}`, street: streets[place % streets.length]!, number: 22000 + ((place * 677) % 1500) };
  }),
);
