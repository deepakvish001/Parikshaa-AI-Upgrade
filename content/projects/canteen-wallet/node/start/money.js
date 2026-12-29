// Money comes and goes as a text in rupees, "15.50". Inside we count whole paise.

export const toPaise = (rupees) => Math.floor(Number(rupees) * 100);

export const toRupees = (paise) => (paise / 100).toFixed(2);
