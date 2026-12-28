// Gives the stall's settings, or throws one error whose `names` lists every bad one.
export function readSettings(env) {
  const names = [];
  const isWhole = (text) => /^\d+$/.test(text);

  const stallName = (env.STALL_NAME || "").trim();
  if (!stallName) names.push("STALL_NAME");

  const tables = Number(env.TABLES);
  if (!isWhole(env.TABLES) || tables < 1 || tables > 40) names.push("TABLES");

  const discountPercent = Number(env.DISCOUNT_PERCENT) || 10;
  if ((env.DISCOUNT_PERCENT && !isWhole(env.DISCOUNT_PERCENT)) || discountPercent > 60) names.push("DISCOUNT_PERCENT");

  const homeDelivery = env.HOME_DELIVERY || "true";
  if (homeDelivery !== "true" && homeDelivery !== "false") names.push("HOME_DELIVERY");

  if (names.length > 0) {
    throw Object.assign(new Error(`Bad settings: ${names.join(", ")}`), { names });
  }
  return Object.freeze({ stallName, tables, discountPercent, homeDelivery: homeDelivery === "true" });
}
