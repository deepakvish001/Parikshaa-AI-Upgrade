// WEB_APPS is one line of settings: "https://desk.example,https://tablet.example"
export const WEB_APPS = process.env.WEB_APPS.split(",").map((origin) => origin.trim());
