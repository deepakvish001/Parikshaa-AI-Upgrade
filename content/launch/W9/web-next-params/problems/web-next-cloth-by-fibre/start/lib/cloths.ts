export type Cloth = { name: string; fibre: string; price: string };

export const fibres = [
  { value: "silk", label: "Silk" },
  { value: "tussar-silk", label: "Tussar silk" },
  { value: "cotton", label: "Cotton" },
  { value: "wool", label: "Wool" },
];

const cloths: Cloth[] = [
  { name: "Bomkai saree", fibre: "silk", price: "₹8,600" },
  { name: "Kota doria", fibre: "cotton", price: "₹1,950" },
  { name: "Bhujodi shawl", fibre: "wool", price: "₹2,300" },
  { name: "Gopalpur stole", fibre: "tussar-silk", price: "₹1,400" },
  { name: "Kanjeevaram saree", fibre: "silk", price: "₹12,400" },
  { name: "Narayanpet saree", fibre: "cotton", price: "₹2,750" },
  { name: "Bhagalpur dupatta", fibre: "tussar-silk", price: "₹1,850" },
];

export async function getCloths(): Promise<Cloth[]> {
  return cloths;
}
