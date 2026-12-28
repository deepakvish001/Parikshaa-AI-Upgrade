export const student = {
  name: "Asha Patil",
  room: "B-12",
  guardian: {
    name: "Meena Patil",
    phone: "98220 14567",
    address: { street: "14 Canal Road", city: "Nashik", pin: "422001" },
  },
};

// letterTo(student) gives "Meena Patil, 14 Canal Road, Nashik 422001"
export function letterTo({ guardian }) {
  const { street, city, pin } = guardian.address;
  return `${guardian.name}, ${street}, ${city} ${pin}`;
}
