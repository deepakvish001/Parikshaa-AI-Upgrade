// ALLOWED_ORIGINS is one line of settings: "https://one.example,https://two.example:8443"
export const ALLOWED = process.env.ALLOWED_ORIGINS.split(",").map((origin) => origin.trim());
