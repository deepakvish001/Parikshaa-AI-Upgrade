const isGroup = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

// Can all these changes be made?
function fits(settings, changes) {
  if (!isGroup(changes)) return false;
  return Object.entries(changes).every(([key, value]) => {
    if (key === "__proto__" || !(key in settings)) return false;
    return typeof settings[key] === "object" && settings[key] !== null ? fits(settings[key], value) : true;
  });
}

function merge(settings, changes) {
  for (const [key, value] of Object.entries(changes)) {
    if (isGroup(value)) merge(settings[key], value);
    else settings[key] = value;
  }
  return settings;
}

/** The settings with the changes in them, or null if the changes must be refused. */
export const changed = (settings, changes) => (fits(settings, changes) ? merge(settings, changes) : null);

/** Is this text a phone number? 10 to 13 digits, and each can be read in one way only. */
export function isPhone(text) {
  return /^\+?\d(?:[ -]?\d){9,12}$/.test(text);
}
