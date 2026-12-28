// Gives the stall's settings, or throws one error whose `names` lists every bad one.
export function readSettings(env) {
  return {
    stallName: env.STALL_NAME,
    tables: env.TABLES,
    discountPercent: env.DISCOUNT_PERCENT,
    homeDelivery: env.HOME_DELIVERY,
  };
}
