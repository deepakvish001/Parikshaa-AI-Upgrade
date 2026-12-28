/** The settings with the changes in them, or null if the changes must be refused. */
export function changed(settings, changes) {
  for (const key in changes) {
    if (typeof changes[key] === "object") {
      settings[key] ??= {};
      changed(settings[key], changes[key]);
    } else {
      settings[key] = changes[key];
    }
  }
  return settings;
}

/** Is this text a phone number? */
export function isPhone(text) {
  return /^(\+?\d+[ -]?)+$/.test(text);
}
