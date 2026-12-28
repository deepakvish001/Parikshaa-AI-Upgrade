/** The settings with the changes in them, or null if the changes must be refused. */
export function changed(settings, changes) {
  if (typeof changes !== "object" || changes === null || Array.isArray(changes)) return null;
  for (const [key, value] of Object.entries(changes)) {
    if (!Object.hasOwn(settings, key)) return null;
    const isGroup = typeof settings[key] === "object" && settings[key] !== null;
    const getsGroup = typeof value === "object" && value !== null && !Array.isArray(value);
    if (isGroup !== getsGroup || Array.isArray(value)) return null;
  }
  return { ...settings, ...changes };
}

/** Is this text a phone number? 10 to 13 digits, and each can be read in one way only. */
export function isPhone(text) {
  return /^\+?\d(?:[ -]?\d){9,12}$/.test(text);
}
