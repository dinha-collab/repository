// Gera um HTML único e autossuficiente (CSS, JS, imagens e fontes embutidos)
// com os mesmos componentes do site, para aprovação sem servidor.
// Não usa o runtime do Next, então abre de qualquer lugar: disco, anexo ou iframe.
// Uso: npm run preview:html [arquivo-de-saida]
import { build, transform } from "esbuild";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve();
const TARGET = path.resolve(process.argv[2] ?? "lev-preview.html");
const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".woff2": "font/woff2" };
const dataUri = async (file) => `data:${MIME[path.extname(file)]};base64,${(await readFile(file)).toString("base64")}`;

// imagens de /public/img, por nome de arquivo
const assets = {};
for (const name of await readdir(path.join(ROOT, "public/img"))) assets[name] = await dataUri(path.join(ROOT, "public/img", name));

// fontes da marca (recorte latino) embutidas, para não depender de rede.
// Com FONTS=google o arquivo usa o link do Google Fonts no lugar.
const useGoogle = process.env.FONTS === "google";
const googleLink = useGoogle
  ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gabarito:wght@400..900&family=Geologica:wght@300..700&display=swap">\n`
  : "";
const fonts = useGoogle
  ? ""
  : `
@font-face{font-family:"Gabarito";font-style:normal;font-weight:400 900;font-display:swap;src:url(${await dataUri(path.join(ROOT, "scripts/fonts/gabarito-latin.woff2"))}) format("woff2")}
@font-face{font-family:"Geologica";font-style:normal;font-weight:300 700;font-display:swap;src:url(${await dataUri(path.join(ROOT, "scripts/fonts/geologica-latin.woff2"))}) format("woff2")}`;

// CSS do site, com as imagens de fundo embutidas
const rawCss = ((await readFile(path.join(ROOT, "src/app/globals.css"), "utf8")) + (await readFile(path.join(ROOT, "src/app/minimal.css"), "utf8"))).replace(
  /url\((["']?)\/img\/([^"')]+)\1\)/g,
  (_, _q, name) => `url("${assets[name]}")`,
);
const { code: css } = await transform(rawCss, { loader: "css", minify: true });

// os mesmos componentes da página, renderizados no cliente
const { outputFiles } = await build({
  stdin: {
    contents: `import { createRoot } from "react-dom/client";
import Page from "./src/app/page";
createRoot(document.getElementById("root")).render(<Page />);`,
    resolveDir: ROOT,
    loader: "tsx",
  },
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2020",
  jsx: "automatic",
  write: false,
  legalComments: "none",
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#06563E">
<title>Seja um Revendedor Lev</title>
${googleLink}<style>${fonts}
${css}</style>
</head>
<body>
<div id="root"></div>
<script>window.__LEV_ASSETS__=${JSON.stringify(assets)};</script>
<script>${js}</script>
</body>
</html>
`;

await writeFile(TARGET, html);
console.log(`${path.basename(TARGET)} · ${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB`);
