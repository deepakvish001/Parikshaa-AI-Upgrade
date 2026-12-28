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
      next[key] = value ?? settings[key]; // keep the old one if nothing came
    }
  }
  return next;
}

/** Is this text a phone number? 10 to 13 digits, and each can be read in one way only. */
export function isPhone(text) {
  return /^\+?\d(?:[ -]?\d){9,12}$/.test(text);
}
