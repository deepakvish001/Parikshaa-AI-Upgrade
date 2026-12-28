// What the counter knows: the kitchen's shelves and today's orders.
export const kitchen = {
  stock: { rice: 40, toorDal: 12, ghee: 3 },
  shifts: [{ cook: "Shobha", from: "06:00" }, { cook: "Ganesh", from: "10:30" }],
};

export const orders = new Map([
  ["21", { id: 21, building: "Magarpatta Tower 3", state: "packed" }],
  ["22", { id: 22, building: "Fatima Nagar Flats", state: "on the way" }],
]);
