export type Order = { number: number; item: string; buyer: string; hall: string };

const rows: [hall: string, item: string, buyer: string][] = [
  ["Silk", "Dharmavaram saree", "Meera Joshi"],
  ["Dye & Print", "Bagru bedspread", "Hotel Ambar"],
  ["Dye & Print", "Ajrakh stole", "Farhan Qureshi"],
  ["Wool", "Pattu blanket", "Tenzin Dolma"],
  ["Silk", "Mysore silk saree", "Anita Deshmukh"],
  ["Dye & Print", "Dabu cushion covers", "Roshni D'Souza"],
  ["Silk", "Patola dupatta", "Kiran Shah"],
  ["Dye & Print", "Kalamkari wall cloth", "Sevagram Library"],
  ["Dye & Print", "Sanganeri kurta cloth", "Pooja Rathod"],
  ["Silk", "Raw silk for a jacket", "Vikram Bose"],
  ["Wool", "Kinnauri shawl", "Harpreet Gill"],
  ["Dye & Print", "Bandhani saree", "Nilima Wankhede"],
  ["Silk", "Baluchari saree", "Sudha Raman"],
  ["Dye & Print", "Batik table runner", "Cafe Orange City"],
  ["Silk", "Eri silk scarf", "Joy Marak"],
  ["Dye & Print", "Leheriya turban cloth", "Mahendra Solanki"],
  ["Silk", "Arani saree", "Revathi Nair"],
  ["Dye & Print", "Indigo quilt cover", "Aarti Kulkarni"],
  ["Silk", "Tanchoi blouse piece", "Zoya Sheikh"],
  ["Dye & Print", "Bagh print saree", "Lata Uikey"],
  ["Silk", "Garad saree", "Moushumi Pal"],
  ["Wool", "Kullu patti border", "Dev Negi"],
  ["Dye & Print", "Shibori scarf", "Ishita Rao"],
];

const orders: Order[] = rows.map(([hall, item, buyer], index) => ({ number: 101 + index, item, buyer, hall }));

/** The orders of one hall, or all orders when no hall is given. The oldest comes first. */
export async function getOrders(hall?: string): Promise<Order[]> {
  return hall === undefined ? orders : orders.filter((order) => order.hall === hall);
}
