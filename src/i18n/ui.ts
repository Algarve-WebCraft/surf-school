import type { Locale } from "./routes";

export const languages = {
  en: { name: "English", htmlLang: "en-GB", label: "EN" },
  pt: { name: "Português", htmlLang: "pt-PT", label: "PT" },
};

export const ui = {
  en: {
    "nav.pick": "how we pick the beach",
    "nav.beaches": "the beaches",
    "nav.prices": "prices",
    "nav.questions": "questions",
    "nav.book": "book a lesson",
    "nav.main": "Main navigation",
    "header.skip": "Skip to main content",
    "header.languages": "Language",
    "header.home": "Esquina Surf School, home",
    "logo.name": "esquina",
    "logo.place": "surf school, Vila do Bispo",
    "footer.school": "the school",
    "footer.onPage": "on this page",
    "footer.nav": "Footer navigation",
    "footer.hours": "Every day, 9:00 to 19:00",
    "footer.top": "back to top",
    "footer.copyright": "© 2026 Esquina Surf School",
    "footer.credit": "Website created by",
  },
  pt: {
    "nav.pick": "como escolhemos a praia",
    "nav.beaches": "as praias",
    "nav.prices": "preços",
    "nav.questions": "perguntas",
    "nav.book": "marcar uma aula",
    "nav.main": "Navegação principal",
    "header.skip": "Saltar para o conteúdo principal",
    "header.languages": "Idioma",
    "header.home": "Esquina Surf School, início",
    "logo.name": "esquina",
    "logo.place": "escola de surf, Vila do Bispo",
    "footer.school": "a escola",
    "footer.onPage": "nesta página",
    "footer.nav": "Navegação do rodapé",
    "footer.hours": "Todos os dias, das 9:00 às 19:00",
    "footer.top": "voltar ao topo",
    "footer.copyright": "© 2026 Esquina Surf School",
    "footer.credit": "Website criado por",
  },
} as const;

export type UiKey = keyof (typeof ui)[Locale];
