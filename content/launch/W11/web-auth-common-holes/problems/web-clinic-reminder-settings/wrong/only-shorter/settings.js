const isGroup = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

/** The settings with the changes in them, or null if the changes must be refused. */
export function changed(settings, changes) {
  if (!isGroup(changes)) return null;
  const next = { ...settings }; // a copy: nothing is changed if a later key is refused
  for (const [key, value] of Object.entries(changes)) {
    if (!Object.hasOwn(settings, key)) return null; // only what is there may be changed
    if (isGroup(settings[key])) {
      next[key] = changed(settings[key], value);
      if (next[key] === null) return null;
    } else if (typeof value === "object" && value !== null) {
      return null;
    } else {
      next[key] = value;
    }
  }
  return next;
}

/** Is this text a phone number? */
export function isPhone(text) {
  if (text.length > 1000) return false; // nobody has a number that long
  const digits = text.replace(/\D/g, "").length;
  return /^\+?(\d+[ -]?)+$/.test(text) && /\d$/.test(text) && digits >= 10 && digits <= 13;
}
