/** Todo o conteúdo editorial da página. Edite aqui, não nos componentes. */

// No site, as imagens saem de /public/img. No HTML único de pré-visualização
// (scripts/preview.mjs) elas vêm embutidas em window.__LEV_ASSETS__.
type AssetWindow = Window & { __LEV_ASSETS__?: Record<string, string> };
const embedded = typeof window !== "undefined" ? (window as AssetWindow).__LEV_ASSETS__ : undefined;
export const img = (name: string) => embedded?.[name] ?? `/img/${name}`;

export const hero = {
  title: "Leve a Lev para dentro da sua loja",
  text: "Revenda a marca líder em e-bikes e ofereça aos seus clientes os modelos, acessórios e serviços que fazem da Lev uma referência em mobilidade elétrica.",
  cta: "Quero revender",
  image: img("hero.webp"),
  alt: "E-bike Lev cinza em loja, com capacetes coloridos, bolsas e acessórios expostos na parede",
};

export const band = [
  "Líder em e-bikes no Brasil",
  "166 lojas em 20 estados",
  "16 anos de mobilidade elétrica",
  "+100 mil clientes pedalando Lev",
  "4,8★ de avaliação no Google",
  "Fábrica própria em Manaus",
];

export const manifesto = {
  title: "Por que revender Lev",
  text: "A Lev é líder em e-bikes no Brasil, com produtos desejados, marca consolidada e uma demanda que só cresce. Sua loja começa com um nome que o cliente já procura.",
};

export const oportunidades = {
  title: "Mais oportunidades de receita em cada cliente",
  sub: "Da escolha da e-bike à manutenção, a Lev oferece diferentes caminhos para sua loja gerar receita e construir relacionamentos duradouros com os clientes.",
  cards: [
    {
      n: "01",
      chip: "E-bike e autopropelidos",
      title: "Um portfólio que movimenta sua loja",
      text: "Mais de 16 modelos, do urbano ao cargueiro, para atender diferentes perfis e necessidades. Conte com condições especiais para revendedores e margem de parceiro.",
      image: img("eco-1.webp"),
      alt: "E-bike Lev Mini com estampa floral colorida e banco caramelo",
      bg: "#A5DE81",
      ink: "#06563E",
    },
    {
      n: "02",
      chip: "Peças e acessórios",
      title: "Mais possibilidades em cada venda",
      text: "Capacetes, cadeirinhas infantis, cestas, pneus, cadeados e mais de 50 itens para complementar a experiência de cada cliente e ampliar o valor de cada compra.",
      image: img("eco-2.webp"),
      alt: "Acessórios: baú, capacete Lev verde, banco caramelo, bagageiro em grade e cesto",
      bg: "#A0C818",
      ink: "#06563E",
    },
    {
      n: "03",
      chip: "Oficina autorizada",
      title: "Serviços que geram receita o ano todo",
      text: "Ofereça revisão, manutenção e garantia com treinamento e suporte da fábrica. Sua oficina pode se tornar uma assistência técnica autorizada e ganhar destaque no site da Lev.",
      image: img("eco-3.webp"),
      alt: "Mecânico montando a roda de uma e-bike Lev azul no cavalete",
      bg: "#06563E",
      ink: "#FFFBED",
    },
  ],
};

export const fabrica = {
  title: "Uma estrutura robusta por trás de cada venda",
  text: "Da produção à distribuição, a Lev tem estrutura própria para garantir qualidade, abastecimento e suporte aos seus parceiros.",
  image: img("fabrica.webp"),
  alt: "Vista aérea da fábrica da Lev em Manaus",
  stats: [
    { value: "3.200 m²", label: "Fábrica · Manaus\u00a0·\u00a0AM" },
    { value: "3.000 m²", label: "Centro de distribuição · RJ" },
    { value: "1.200 m²", label: "Centro de distribuição · SP" },
  ],
};

export const suporte = {
  title: "Você não vende sozinho",
  sub: "A Lev oferece estrutura e suporte em todas as etapas do seu negócio. Do treinamento da equipe ao pós-venda, você conta com especialistas, ferramentas e recursos para vender mais e atender melhor.",
  cards: [
    { title: "Time comercial dedicado", text: "Um consultor acompanha sua operação, orienta seus pedidos e ajuda a manter seu estoque preparado para vender." },
    { title: "Treinamento", text: "Prepare sua equipe para conhecer os produtos, destacar seus diferenciais e vender com mais confiança." },
    { title: "Suporte técnico", text: "Conte com orientação especializada da fábrica para capacitar sua oficina e realizar os serviços." },
    { title: "Marketing", text: "Tenha acesso a materiais de divulgação, conteúdos para redes sociais e campanhas nacionais para impulsionar suas vendas." },
    { title: "Pós-venda", text: "Ofereça mais segurança aos seus clientes com a estrutura de garantia e o suporte da Lev." },
  ],
  cta: "Quero revender",
};

export const marca = {
  title: "Uma marca forte faz diferença na hora de vender",
  sub: "A Lev conquista a confiança dos consumidores, recebe reconhecimento da imprensa e se destaca no varejo. São prêmios, avaliações positivas e uma marca presente em grandes canais de venda. Ao revender Lev, sua loja também se beneficia dessa credibilidade.",
  cards: [
    { eyebrow: "Prêmio · 2026", title: "Prêmio Mais Amados", go: "Ler mais", image: img("aw-1.jpg"), alt: "E-bike Lev Cruiser e casal sentados na mureta da orla de Ipanema", logo: img("awlogo-1.png"), logoAlt: "Veja Rio" },
    { eyebrow: "Reconhecimento · 2026", title: "2º lugar no Prêmio Reclame Aqui", go: "Ler mais", image: img("aw-2.jpg"), alt: "Troféu Empresa Campeã do Prêmio Reclame Aqui erguido em cerimônia", logo: img("awlogo-2.png"), logoAlt: "Reclame Aqui" },
    { eyebrow: "Varejo · 2026", title: "À venda no Magazine Luiza", go: "Ler mais", image: img("aw-3.jpg"), alt: "E-bike Lev Cruiser em palco com letreiro luminoso Magalu", logo: img("awlogo-3.png"), logoAlt: "Magalu" },
  ],
  reputacao: { eyebrow: "Reputação", title: "Nota 4,8 no Google e NPS 70", go: "Ver avaliações", big: "4,8", nps: "NPS 70" },
};

export const perfil = {
  title: "Revenda Lev é para lojas que querem crescer com elétrica",
  sub: "Buscamos parceiros com loja física, atendimento consultivo e vontade de ser referência em mobilidade elétrica na sua cidade.",
  cta: "Quero revender",
};

export const mapa = {
  title: "Temos autorizadas por todo o Brasil",
  sub: "A Lev conta hoje com lojas próprias e revendedores autorizados por todo o Brasil. A expansão da rede é feita de forma criteriosa, considerando o perfil da loja e o potencial regional.",
  placeholder: "Buscar por cidade, bairro ou loja",
  empty: "Nenhuma cidade encontrada.",
};

export const depoimentos = {
  title: "Quem revende, recomenda",
  items: [
    {
      quote: "[Depoimento do revendedor: um resultado concreto com a Lev. Ex.: em quanto tempo a e-bike virou um dos produtos que mais vendem na loja.]",
      name: "[Nome]",
      role: "Revendedor Lev há [X] anos · [Cidade, UF]",
    },
    {
      quote: "[Depoimento do revendedor: o que mudou na loja depois da Lev. Ex.: novos clientes, peças e serviços de oficina.]",
      name: "[Nome]",
      role: "Revendedora Lev há [X] anos · [Cidade, UF]",
    },
  ],
};

export const cadastro = {
  title: ["Tem Lev.", "Tem negócio"],
  sub: "Cadastre sua loja e nossa equipe entrará em contato para apresentar as oportunidades e condições para revender Lev.",
  benefits: ["Retorno do nosso time em até 5 dias úteis", "Sem custo para se cadastrar", "Condições especiais para novos parceiros"],
  steps: ["Sua loja", "Sua empresa", "Contato"],
  setores: ["Bicicletaria", "Mobilidade elétrica", "Esporte e outdoor", "Motos", "Lifestyle e casa", "Outro"],
  doneTitle: "Recebemos seu cadastro!",
  doneText: "Nosso time de expansão vai analisar o perfil da sua loja e entra em contato em até 5 dias úteis.",
  time: "Leva menos de 2 minutos",
};

export const faq = {
  title: "Perguntas frequentes",
  items: [
    { q: "Preciso ter loja física para revender Lev?", a: "Sim. A Lev trabalha com lojas já estabelecidas, com ponto físico e estrutura de atendimento. Cada solicitação é avaliada individualmente." },
    { q: "A Lev trabalha com exclusividade por cidade ou região?", a: "A definição de atuação regional é avaliada caso a caso, considerando o perfil da loja e o potencial da região. A preferência é abrir lojas onde ainda não há lojas próprias." },
    { q: "A Lev oferece suporte técnico e comercial?", a: "Sim. Os revendedores contam com suporte técnico, treinamento para equipe de vendas e materiais de apoio à comunicação e exposição em loja." },
    { q: "Como funciona a análise do formulário?", a: "Após o envio, nosso time avalia o perfil da loja, a região de atuação e o alinhamento com o posicionamento da marca. Em caso de interesse mútuo, entramos em contato para uma conversa inicial." },
    { q: "Existe pedido mínimo ou volume obrigatório?", a: "Os termos comerciais são definidos durante o processo de alinhamento, respeitando o porte da loja e o modelo de parceria." },
  ],
};

export const contato = {
  title: "Vamos levar a mobilidade elétrica mais longe?",
  cta: "Quero revender",
  email: "b2b@golev.com.br",
  image: img("eco-1.webp"),
  alt: "E-bike Lev Mini com estampa floral colorida",
};

export const nav = {
  links: [
    { label: "Bikes", href: "#topo", chevron: true },
    { label: "Acessórios", href: "#topo" },
    { label: "Lojas", href: "#lojas" },
    { label: "Atletas", href: "#topo" },
  ],
  buy: "Comprar",
  login: "Login",
  cta: "Quero revender",
};

export const footer = {
  columns: [
    { title: "A Lev", links: ["Sobre a Lev", "Empresa B", "Impacto e Sustentabilidade", "Acessibilidade"] },
    { title: "Suporte", links: ["FAQ", "Manuais", "Garantias", "Transferência de Propriedade", "Notas Fiscais", "Fale com a Lev"] },
    { title: "Governança", links: ["Política de Qualidade", "Nossas Políticas", "Relatórios de Impacto", "Guia de Boas Práticas"] },
    { title: "Oportunidades", links: ["Seja um Revendedor", "Trabalhe Conosco", "Envio de Currículo"] },
  ],
  news: "Cadastre-se para receber e-mails da Lev e tenha acesso antecipado a novas ofertas, conteúdos exclusivos, eventos e muito mais",
  privacy: "https://golev.com.br/pages/politica-de-privacidade",
  legal: "Lev Bicicletas · RBJL Comércio de Bicicletas EIRELI · CNPJ 22.682.168/0001-67 · Rua General Polidoro, 59, Botafogo, Rio de Janeiro/RJ · CEP 22280-004",
  seal: img("bseal.png"),
};
