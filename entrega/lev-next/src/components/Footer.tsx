"use client";

import { footer } from "@/data/content";
import { icons } from "@/data/icons";
import Svg from "./Svg";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap ft-top">
        <div className="ft-grid">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((label) => (
                  <li key={label}>
                    <a href={label === "Seja um Revendedor" ? "#topo" : "#"}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="ft-side">
          <div className="ft-social">
            {icons.social.map((s) => (
              <a href="#" key={s.label} aria-label={`Lev no ${s.label}`}>
                <Svg html={s.icon} />
              </a>
            ))}
          </div>
          <div className="ft-news">
            <p>{footer.news}</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Seu e-mail aqui" aria-label="Seu e-mail" />
              <button className="pill sm" type="submit">
                Enviar
              </button>
            </form>
            <label className="ft-chk">
              <input type="checkbox" />{" "}
              <span>
                Marcando aqui você concorda com nossa <a href={footer.privacy}>Política de Privacidade</a>
              </span>
            </label>
          </div>
          <img className="ft-seal" src={footer.seal} alt="Empresa B Certificada" loading="lazy" />
        </div>
      </div>
      <div className="ft-legal">
        <div className="wrap">{footer.legal}</div>
      </div>
      <div className="ft-cookies">
        <a href="#">Gerenciar cookies</a>
      </div>
    </footer>
  );
}
