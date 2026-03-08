export type NicheKey = "ecom" | "auto" | "med" | "edu" | "realty" | "finance" | "default";

interface NicheData {
  genitive: string;   // кого/чего — для заголовков
  nominative: string; // кто/что — для кнопок
  short: string;      // краткое название
}

export const NICHE_MAP: Record<NicheKey, NicheData> = {
  ecom: {
    genitive: "интернет-магазинов",
    nominative: "интернет-магазины",
    short: "ecommerce",
  },
  auto: {
    genitive: "автодилеров",
    nominative: "автодилеры",
    short: "авто",
  },
  med: {
    genitive: "медицинских клиник",
    nominative: "медклиники",
    short: "медицина",
  },
  edu: {
    genitive: "онлайн-школ",
    nominative: "онлайн-школы",
    short: "образование",
  },
  realty: {
    genitive: "агентств недвижимости",
    nominative: "недвижимость",
    short: "недвижимость",
  },
  finance: {
    genitive: "финансовых компаний",
    nominative: "финансы",
    short: "финансы",
  },
  default: {
    genitive: "вашего бизнеса",
    nominative: "ваш бизнес",
    short: "бизнес",
  },
};

export function getNicheFromURL(): NicheKey {
  if (typeof window === "undefined") return "default";
  const params = new URLSearchParams(window.location.search);
  const niche = params.get("niche");
  if (niche && niche in NICHE_MAP) return niche as NicheKey;
  return "default";
}
