// The milk in a tank after a pour. Both have { litres, fat }; fat is in percent.
export function blend(tank, pour) {
  const fatInTank = (tank.litres * tank.fat) / 100;
  const fatInPour = (pour.litres * pour.fat) / 100;
  const litres = tank.litres + pour.litres;
  return { litres, fat: ((fatInTank + fatInPour) / litres) * 100 };
}
