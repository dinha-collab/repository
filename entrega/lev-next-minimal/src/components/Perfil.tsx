import { perfil } from "@/data/content";
import { icons } from "@/data/icons";

export default function Perfil() {
  const tipos = Array.from(new Set(icons.marquee.flat().map((i) => i.label)));
  return (
    <section id="perfil" className="sec">
      <div className="wrap">
        <header className="head center">
          <h2 className="h2" data-split>
            {perfil.title}
          </h2>
          <p className="sub" data-fade>
            {perfil.sub}
          </p>
        </header>
        <ul className="tags" aria-label="Tipos de loja que revendem Lev" data-stagger>
          {tipos.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="cta-row center" data-fade>
          <a className="pill" href="#cadastro">
            {perfil.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
