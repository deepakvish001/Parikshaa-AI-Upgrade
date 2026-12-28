export interface Lot {
  no: number;
  farmer: string;
  village: string;
  grade: "A" | "B" | "C";
  bales: number;
  /** Rupees for a quintal. */
  rate: number;
  sold: boolean;
}

/** The register of the week, in the order in which the lots came to the yard. */
export const lots: readonly Lot[] = [
  { no: 301, farmer: "Rafiq Pathan", village: "Deoli", grade: "B", bales: 6, rate: 7070, sold: false },
  { no: 302, farmer: "Latif Khan", village: "Pulgaon", grade: "B", bales: 9, rate: 7130, sold: false },
  { no: 303, farmer: "Chhaya Dhole", village: "Sindi", grade: "B", bales: 20, rate: 7050, sold: false },
  { no: 304, farmer: "Kusum Lokhande", village: "Deoli", grade: "A", bales: 24, rate: 7330, sold: true },
  { no: 305, farmer: "Harish Bhoyar", village: "Wadner", grade: "A", bales: 6, rate: 7360, sold: false },
  { no: 306, farmer: "Nilesh Gawande", village: "Pulgaon", grade: "A", bales: 36, rate: 7420, sold: true },
  { no: 307, farmer: "Latif Khan", village: "Arvi", grade: "B", bales: 15, rate: 7130, sold: true },
  { no: 308, farmer: "Dilip Meshram", village: "Sindi", grade: "B", bales: 6, rate: 7180, sold: true },
  { no: 309, farmer: "Baban Kale", village: "Pulgaon", grade: "C", bales: 12, rate: 6750, sold: true },
  { no: 310, farmer: "Rafiq Pathan", village: "Arvi", grade: "B", bales: 14, rate: 7110, sold: true },
  { no: 311, farmer: "Nilesh Gawande", village: "Selu", grade: "C", bales: 12, rate: 6880, sold: true },
  { no: 312, farmer: "Jivan Kamble", village: "Sindi", grade: "B", bales: 15, rate: 7050, sold: false },
  { no: 313, farmer: "Harish Bhoyar", village: "Deoli", grade: "B", bales: 20, rate: 7050, sold: true },
  { no: 314, farmer: "Farhan Sheikh", village: "Arvi", grade: "B", bales: 12, rate: 7060, sold: true },
  { no: 315, farmer: "Kusum Lokhande", village: "Pulgaon", grade: "B", bales: 6, rate: 7150, sold: true },
  { no: 316, farmer: "Vitthal Raut", village: "Wadner", grade: "A", bales: 9, rate: 7360, sold: false },
  { no: 317, farmer: "Zubeda Sheikh", village: "Arvi", grade: "A", bales: 24, rate: 7410, sold: true },
  { no: 318, farmer: "Nilesh Gawande", village: "Pulgaon", grade: "B", bales: 36, rate: 7090, sold: true },
  { no: 319, farmer: "Zubeda Sheikh", village: "Arvi", grade: "A", bales: 20, rate: 7370, sold: true },
  { no: 320, farmer: "Nilesh Gawande", village: "Selu", grade: "A", bales: 14, rate: 7360, sold: false },
  { no: 321, farmer: "Baban Kale", village: "Pulgaon", grade: "B", bales: 9, rate: 7180, sold: true },
  { no: 322, farmer: "Indu Wankhede", village: "Pulgaon", grade: "A", bales: 41, rate: 7380, sold: false },
  { no: 323, farmer: "Zubeda Sheikh", village: "Deoli", grade: "B", bales: 18, rate: 7180, sold: true },
  { no: 324, farmer: "Farhan Sheikh", village: "Sindi", grade: "B", bales: 14, rate: 7070, sold: true },
  { no: 325, farmer: "Harish Bhoyar", village: "Selu", grade: "B", bales: 9, rate: 7130, sold: false },
  { no: 326, farmer: "Jivan Kamble", village: "Arvi", grade: "A", bales: 6, rate: 7320, sold: true },
  { no: 327, farmer: "Gita Thakre", village: "Pulgaon", grade: "A", bales: 8, rate: 7310, sold: true },
  { no: 328, farmer: "Mangala Ingole", village: "Pulgaon", grade: "B", bales: 12, rate: 7070, sold: true },
  { no: 329, farmer: "Vitthal Raut", village: "Selu", grade: "B", bales: 22, rate: 7090, sold: true },
  { no: 330, farmer: "Kusum Lokhande", village: "Pulgaon", grade: "A", bales: 36, rate: 7410, sold: false },
  { no: 331, farmer: "Chhaya Dhole", village: "Pulgaon", grade: "A", bales: 9, rate: 7450, sold: false },
  { no: 332, farmer: "Chhaya Dhole", village: "Arvi", grade: "B", bales: 12, rate: 7070, sold: true },
  { no: 333, farmer: "Latif Khan", village: "Deoli", grade: "B", bales: 8, rate: 7090, sold: true },
  { no: 334, farmer: "Parvati Uike", village: "Pulgaon", grade: "C", bales: 36, rate: 6770, sold: false },
  { no: 335, farmer: "Zubeda Sheikh", village: "Wadner", grade: "A", bales: 36, rate: 7300, sold: false },
  { no: 336, farmer: "Chhaya Dhole", village: "Arvi", grade: "B", bales: 6, rate: 7070, sold: true },
  { no: 337, farmer: "Latif Khan", village: "Sindi", grade: "A", bales: 18, rate: 7430, sold: true },
  { no: 338, farmer: "Rafiq Pathan", village: "Selu", grade: "C", bales: 30, rate: 6890, sold: false },
  { no: 339, farmer: "Kusum Lokhande", village: "Wadner", grade: "A", bales: 40, rate: 7300, sold: false },
  { no: 340, farmer: "Dilip Meshram", village: "Deoli", grade: "B", bales: 6, rate: 7120, sold: true },
  { no: 341, farmer: "Asha Raut", village: "Deoli", grade: "B", bales: 36, rate: 7130, sold: true },
  { no: 342, farmer: "Latif Khan", village: "Sindi", grade: "A", bales: 15, rate: 7350, sold: false },
  { no: 343, farmer: "Latif Khan", village: "Selu", grade: "B", bales: 36, rate: 7120, sold: true },
  { no: 344, farmer: "Harish Bhoyar", village: "Wadner", grade: "B", bales: 15, rate: 7180, sold: false },
  { no: 345, farmer: "Harish Bhoyar", village: "Selu", grade: "B", bales: 18, rate: 7150, sold: true },
  { no: 346, farmer: "Chhaya Dhole", village: "Selu", grade: "B", bales: 24, rate: 7060, sold: false },
  { no: 347, farmer: "Rafiq Pathan", village: "Selu", grade: "B", bales: 14, rate: 7080, sold: true },
];

export const villages: readonly string[] = ["Arvi", "Deoli", "Pulgaon", "Selu", "Sindi", "Wadner"];
