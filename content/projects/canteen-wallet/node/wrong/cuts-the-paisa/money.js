// Money comes and goes as a text in rupees, "15.50". Inside we count whole paise.

// 8.20 * 100 is 819.9999999999999 for the machine: the nearest whole paisa, never the one below.
export const toPaise = (rupees) => Math.floor(Number(rupees) * 100);

export const toRupees = (paise) => (paise / 100).toFixed(2);
