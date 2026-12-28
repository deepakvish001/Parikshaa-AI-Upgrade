// Gives the stall's settings, or throws one error whose `names` lists every bad one.
export function readSettings(env) {
  const names = [];

  // Looks at one setting: `read` gives its value, or undefined if the text is no good.
  function setting(name, read, whenMissing) {
    const text = env[name] ?? "";
    const value = text === "" ? whenMissing : read(text);
    if (value === undefined) names.push(name);
    return value;
  }

  const settings = {
    stallName: setting("STALL_NAME", (text) => text.trim() || undefined),
    tables: setting("TABLES", wholeNumber(1, 40)),
    discountPercent: setting("DISCOUNT_PERCENT", wholeNumber(0, 60), 10),
    homeDelivery: setting("HOME_DELIVERY", yesOrNo, true),
  };

  if (names.length > 0) {
    throw Object.assign(new Error(`Bad settings: ${names.join(", ")}`), { names });
  }
  return Object.freeze(settings);
}

function wholeNumber(lowest, highest) {
  return (text) => {
    const number = Number(text);
    return /^\d+$/.test(text) && number >= lowest && number <= highest ? number : undefined;
  };
}

function yesOrNo(text) {
  if (text === "true") return true;
  if (text === "false") return false;
}
