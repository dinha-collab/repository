import { contato } from "@/data/content";

export default function Contato() {
  return (
    <section id="contato" className="sec last">
      <div className="wrap ct">
        <h2 className="h2" data-split>
          {contato.title}
        </h2>
        <div className="ct-ctas" data-fade>
          <a className="pill" href="#cadastro">
            {contato.cta}
          </a>
          <a className="link" href={`mailto:${contato.email}`}>
            Falar por e-mail →
          </a>
          <a className="link" href="#" data-todo="whatsapp a confirmar">
            Falar por WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
