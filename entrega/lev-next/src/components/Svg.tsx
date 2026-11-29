/** Renderiza um SVG vindo dos dados (ícones e logo da marca). */
export default function Svg({ html, className }: { html: string; className?: string }) {
  return <span className={className ? `svg ${className}` : "svg"} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />;
}
