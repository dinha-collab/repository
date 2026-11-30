# Lev · Seja um Revendedor

Landing page B2B da Lev em **Next.js (App Router) + TypeScript**, com animações em **GSAP + ScrollTrigger**.
Exportação 100% estática: não precisa de servidor Node em produção.

## Rodar

```bash
npm install
npm run dev          # desenvolvimento em http://localhost:3000
npm run build        # gera o site estático em out/
npm run typecheck    # checagem de tipos
npm run preview:html # gera lev-preview.html, um arquivo único para aprovação
```

`out/` pode ser publicado em qualquer hospedagem estática. `lev-preview.html` embute CSS, JS, imagens e fontes
e abre direto do disco, sem servidor.

## Estrutura

```
src/
  app/
    layout.tsx        metadados, fontes (Gabarito e Geologica) e CSS global
    page.tsx          ordem das seções
    globals.css       tokens da marca e estilos por seção
  components/         uma seção por arquivo
  data/
    content.ts        todos os textos e caminhos de imagem (edite aqui)
    generated.json    logo, ícones, mapa SVG e as 166 lojas
    cidades.json      5.571 municípios para o autocomplete
  lib/gsap.ts         registro dos plugins, media queries e o hook useGsap
public/img/           fotos e logos
scripts/preview.mjs   gera o HTML único
```

## Animações

Tudo respeita `prefers-reduced-motion`: com a opção ativa no sistema nada anima e o conteúdo fica visível.

| Efeito | Onde | Arquivo |
|---|---|---|
| Parallax | foto do hero e foto da fábrica | `Hero.tsx`, `Fabrica.tsx` |
| Reveal com máscara | títulos e fotos dos prêmios (clip-path) | `Motion.tsx` |
| Scale suave | hero ao carregar, fábrica durante a rolagem, mapa ao entrar | `Hero.tsx`, `Fabrica.tsx`, `Mapa.tsx` |
| Pin | manifesto (leitura palavra a palavra), oportunidades e suporte (cards na horizontal) | `Manifesto.tsx`, `HScroll.tsx` |
| Vidro | header fixo translúcido | `Header.tsx` |
| Pins do mapa | 166 pins caem do centro para fora | `Mapa.tsx` |

As entradas genéricas são ligadas por atributo no HTML, sem código por elemento:
`data-split` (título por máscara), `data-fade` (sobe e aparece), `data-stagger` (filhos em cascata) e `data-clip` (imagem por máscara).

### Desktop e mobile

As media queries ficam em `src/lib/gsap.ts`.

- **Pin horizontal** só em telas largas e com altura a partir de 700px. No mobile, as mesmas filas viram carrossel por gesto, com encaixe e barra de progresso.
- **Manifesto** prende a tela no desktop. No mobile acende junto com a rolagem, sem prender.
- Hover com sombra dura só em dispositivos com mouse.

Títulos nunca passam de duas linhas: se passarem, `Motion.tsx` reduz a fonte até caber, com piso de 22px.

## Identidade

Cores: bege `#EDE7DE`, creme `#F5F1EA`, Mata Atlântica `#06563E`, Verde Lev `#A0C818`, Parque `#A5DE81`.
Tipografia: Gotham nos títulos (Montserrat como substituta enquanto a licença não for embutida), Geologica no texto. Contorno de 2px, CTAs em pílula, respiro de 180px entre seções no desktop e 80px no mobile.

## Pendências de conteúdo

- O formulário valida e mostra a confirmação, mas ainda não envia para lugar nenhum. Ligar `onSubmit` de `Cadastro.tsx` ao CRM ou a uma rota de API.
- Link do WhatsApp em `Contato.tsx` está como `#`.
- Depoimentos em `content.ts` são marcadores entre colchetes.
- Links do menu e do rodapé apontam para `#`.
