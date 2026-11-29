import generated from "./generated.json";

export type Loja = { n: string; a: string; u: string; t: "lev" | "rede" };

export const icons = {
  logo: generated.logo,
  chevron: generated.chevron,
  search: generated.search,
  cart: generated.cart,
  gog: generated.gog,
  star: generated.star,
  suporte: generated.vc,
  marquee: generated.mq,
  searchSmall: generated.searchIc,
  pinLev: generated.pinLev,
  pinRede: generated.pinRede,
  avatar: generated.avatar,
  check: generated.check,
  mail: generated.mail,
  whats: generated.whats,
  bolt: generated.bolt,
  social: generated.social,
};

export const mapSvg: string = generated.map;
export const lojas = generated.lojas as Loja[];
export const ufs = generated.uf as Record<string, string>;
