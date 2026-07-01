export const shadows = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
  inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
  none: "0 0 #0000",

  glow: {
    primary: "0 0 20px rgb(99 102 241 / 0.35), 0 0 40px rgb(99 102 241 / 0.15)",
    accent: "0 0 20px rgb(6 182 212 / 0.35), 0 0 40px rgb(6 182 212 / 0.15)",
    white: "0 0 20px rgb(255 255 255 / 0.15), 0 0 40px rgb(255 255 255 / 0.05)",
  },

  colored: {
    primary: "0 4px 14px 0 rgb(99 102 241 / 0.35)",
    accent: "0 4px 14px 0 rgb(6 182 212 / 0.35)",
  },
} as const;

export type ShadowKey = keyof typeof shadows;
