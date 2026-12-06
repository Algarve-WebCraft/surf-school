export const defaultLocale = "en";

export const routes = {
  en: {
    home: "",
  },
  pt: {
    home: "",
  },
} as const;

export type Locale = keyof typeof routes;
export type Page = keyof (typeof routes)[typeof defaultLocale];
