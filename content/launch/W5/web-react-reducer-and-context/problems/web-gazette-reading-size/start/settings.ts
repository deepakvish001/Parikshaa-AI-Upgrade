export const sizes = ["small", "normal", "large"] as const;

export interface Settings {
  size: (typeof sizes)[number];
  openLines: boolean;
}

export const startSettings: Settings = { size: "normal", openLines: false };
