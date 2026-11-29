"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";
import { cadastro } from "@/data/content";
import { icons } from "@/data/icons";
import cidadesJson from "@/data/cidades.json";
import Svg from "./Svg";

const CIDADES = cidadesJson as string[];
let cidadesNorm: string[] | null = null;
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const getCidadesNorm = () => (cidadesNorm ??= CIDADES.map(norm));

const digits = (v: string) => v.replace(/\D/g, "");
const maskCNPJ = (value: string) =>
  digits(value)
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
const maskTel = (value: string) => {
  const v = digits(value).slice(0, 11);
  if (v.length <= 2) return v.length ? `(${v}` : "";
  if (v.length <= 6) return `(${v.slice(0, 2)}) ${v.slice(2)}`;
  if (v.length <= 10) return `(${v.slice(0, 2)}) ${v.slice(2, 6)}-${v.slice(6)}`;
  return `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
};
const cnpjOk = (value: string) => {
  const c = digits(value);
  if (c.length !== 14 || /^(\d)\1+$/.test(c)) return false;
  const dv = (n: number) => {
    let sum = 0;
    let w = n - 7;
    for (let i = 0; i < n; i++) {
      sum += Number(c[i]) * w--;
      if (w < 2) w = 9;
    }
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return dv(12) === Number(c[12]) && dv(13) === Number(c[13]);
};

type Field = "razao" | "cnpj" | "cidade" | "nome" | "tel" | "mail" | "site";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const CHECKS: Record<Field, (v: string) => true | string> = {
  razao: (v) => v.trim().length >= 3 || "Informe a razão social.",
  cnpj: (v) => cnpjOk(v) || "CNPJ inválido.",
  cidade: (v) => CIDADES.includes(v) || "Escolha uma cidade da lista.",
  nome: (v) => v.trim().split(/\s+/).length >= 2 || "Informe nome e sobrenome.",
  tel: (v) => [10, 11].includes(digits(v).length) || "Telefone incompleto.",
  mail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "E-mail inválido.",
  site: () => true,
};
const STEP_FIELDS: Field[][] = [[], ["razao", "cnpj", "cidade"], ["nome", "tel", "mail", "site"]];
const EMPTY: Values = { razao: "", cnpj: "", cidade: "", nome: "", tel: "", mail: "", site: "" };
const CONFETTI = ["#A0C818", "#06563E", "#3E9B5B", "#E1D7C8"];

type InputProps = {
  id: Field;
  label: React.ReactNode;
  placeholder: string;
  values: Values;
  errors: Errors;
  onChange: (id: Field, value: string) => void;
  onBlur: (id: Field) => void;
  extra?: React.InputHTMLAttributes<HTMLInputElement>;
  children?: React.ReactNode;
  className?: string;
};

function Input({ id, label, placeholder, values, errors, onChange, onBlur, extra, children, className }: InputProps) {
  return (
    <div className={`mf-f${errors[id] ? " bad" : ""}${className ? ` ${className}` : ""}`}>
      <label htmlFor={`f-${id}`}>{label}</label>
      <input
        id={`f-${id}`}
        placeholder={placeholder}
        value={values[id]}
        onChange={(e) => onChange(id, e.target.value)}
        onBlur={() => onBlur(id)}
        aria-invalid={Boolean(errors[id])}
        {...extra}
      />
      {children}
      <small className="mf-err" aria-live="polite">
        {errors[id] ?? ""}
      </small>
    </div>
  );
}

/** Cadastro em três passos, com máscaras, validação, autocomplete de cidade e confirmação animada. */
export default function Cadastro() {
  const form = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [setor, setSetor] = useState("");
  const [loja, setLoja] = useState("");
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [items, setItems] = useState<string[]>([]);
  const [active, setActive] = useState(-1);
  const [confetti, setConfetti] = useState<CSSProperties[]>([]);

  const stepValid = (n: number, v: Values = values) => (n === 1 ? Boolean(setor && loja) : STEP_FIELDS[n - 1].every((f) => CHECKS[f](v[f]) === true));

  /** Mostra erros do passo. "filled" só acusa campos preenchidos; "all" acusa todos. */
  const showErrors = (n: number, mode: "filled" | "all", v: Values = values) => {
    const next: Errors = { ...errors };
    STEP_FIELDS[n - 1]?.forEach((f) => {
      const r = CHECKS[f](v[f]);
      if (r !== true && (mode === "all" || v[f])) next[f] = r;
      else delete next[f];
    });
    setErrors(next);
  };

  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
    if (n === 4) {
      setConfetti(
        Array.from({ length: 36 }, (_, i) => ({
          left: `${50 + (Math.random() * 2 - 1) * 8}%`,
          background: CONFETTI[i % 4],
          animationDelay: `${0.35 + Math.random() * 0.15}s`,
          "--x": `${(Math.random() * 2 - 1) * 260}px`,
          "--y": `${-(120 + Math.random() * 200)}px`,
          "--r": `${Math.random() * 720 - 360}deg`,
        })) as CSSProperties[],
      );
    }
  };

  useEffect(() => {
    if (step < 2 || step > 3) return;
    const id = window.setTimeout(() => form.current?.querySelector<HTMLInputElement>(".mf-step input")?.focus({ preventScroll: true }), 250);
    return () => window.clearTimeout(id);
  }, [step]);

  const closeList = () => {
    setItems([]);
    setActive(-1);
  };

  const onChange = (id: Field, raw: string) => {
    const value = id === "cnpj" ? maskCNPJ(raw) : id === "tel" ? maskTel(raw) : raw;
    const next = { ...values, [id]: value };
    setValues(next);
    if (errors[id]) showErrors(step, "filled", next);
    if (id === "cidade") {
      const q = norm(value.trim());
      if (q.length < 2) return closeList();
      const all = getCidadesNorm();
      const starts: string[] = [];
      const contains: string[] = [];
      for (let i = 0; i < all.length && starts.length < 8; i++) {
        const at = all[i].indexOf(q);
        if (at === 0) starts.push(CIDADES[i]);
        else if (at > 0 && contains.length < 8) contains.push(CIDADES[i]);
      }
      const found = [...starts, ...contains].slice(0, 8);
      setItems(found);
      setActive(found.length ? 0 : -1);
    }
  };

  const onBlur = (id: Field) => {
    if (values[id]) showErrors(step, "filled");
    if (id === "cidade") window.setTimeout(closeList, 120);
  };

  const pickCidade = (cidade: string) => {
    const next = { ...values, cidade };
    setValues(next);
    closeList();
    showErrors(step, "filled", next);
  };

  const onCidadeKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!items.length) return;
    if (e.key === "ArrowDown") {
      setActive((a) => Math.min(a + 1, items.length - 1));
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      setActive((a) => Math.max(a - 1, 0));
      e.preventDefault();
    } else if (e.key === "Enter" && active >= 0) {
      pickCidade(items[active]);
      e.preventDefault();
    } else if (e.key === "Escape") closeList();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!stepValid(step)) return showErrors(step, "all");
    go(step + 1);
  };

  const field = { values, errors, onChange, onBlur };
  const stepStyle = { "--dir": dir } as CSSProperties;

  return (
    <section id="cadastro" className="sec">
      <div className="wrap cad">
        <header className="head">
          <h2 className="h2" data-split>
            {cadastro.title[0]}
            <br />
            {cadastro.title[1]}
          </h2>
          <span className="rule" aria-hidden="true" />
          <p className="sub" data-fade>
            {cadastro.sub}
          </p>
          <ul className="cad-ben" data-stagger>
            {cadastro.benefits.map((b) => (
              <li key={b}>
                <Svg html={icons.check} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </header>

        <form className={`card mf${step === 4 ? " sent" : ""}`} noValidate onSubmit={onSubmit} ref={form} data-fade>
          <div className="mf-prog" aria-hidden="true">
            {cadastro.steps.map((label, i) => (
              <div className={`mf-seg${i < step ? " on" : ""}`} key={label}>
                <i />
                <span>
                  0{i + 1} · {label}
                </span>
              </div>
            ))}
          </div>

          <div className="mf-steps">
            {step === 1 && (
              <div className="mf-step" style={stepStyle} key="s1">
                <fieldset className="mf-q">
                  <legend>Qual é o seu tipo de loja?</legend>
                  <div className="mf-yn mf-chips">
                    {cadastro.setores.map((s) => (
                      <button type="button" key={s} aria-pressed={setor === s} onClick={() => setSetor(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="mf-q">
                  <legend>Possui loja física?</legend>
                  <div className="mf-yn">
                    {[
                      ["sim", "Sim"],
                      ["nao", "Não"],
                    ].map(([v, label]) => (
                      <button type="button" key={v} aria-pressed={loja === v} onClick={() => setLoja(v)}>
                        {label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            {step === 2 && (
              <div className="mf-step" style={stepStyle} key="s2">
                <Input {...field} id="razao" label="Razão social" placeholder="Nome completo da sua empresa" extra={{ autoComplete: "organization" }} />
                <Input {...field} id="cnpj" label="CNPJ" placeholder="00.000.000/0000-00" extra={{ inputMode: "numeric", maxLength: 18 }} />
                <Input
                  {...field}
                  id="cidade"
                  label="Cidade"
                  placeholder="Comece a digitar sua cidade"
                  className="mf-ac"
                  extra={{
                    autoComplete: "off",
                    role: "combobox",
                    "aria-autocomplete": "list",
                    "aria-expanded": items.length > 0,
                    "aria-controls": "f-cidade-list",
                    onKeyDown: onCidadeKey,
                  }}
                >
                  <ul id="f-cidade-list" className="mf-list" role="listbox" hidden={!items.length}>
                    {items.map((cidade, i) => {
                      const cut = cidade.lastIndexOf(", ");
                      return (
                        <li
                          key={cidade}
                          role="option"
                          aria-selected={i === active}
                          className={i === active ? "act" : undefined}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            pickCidade(cidade);
                          }}
                        >
                          <b>{cidade.slice(0, cut)}</b>
                          <span>{cidade.slice(cut + 2)}</span>
                        </li>
                      );
                    })}
                  </ul>
                </Input>
              </div>
            )}

            {step === 3 && (
              <div className="mf-step" style={stepStyle} key="s3">
                <Input {...field} id="nome" label="Nome do responsável" placeholder="Seu nome completo" extra={{ autoComplete: "name" }} />
                <Input {...field} id="tel" label="Telefone / WhatsApp" placeholder="(00) 00000-0000" extra={{ inputMode: "tel", maxLength: 15, autoComplete: "tel" }} />
                <Input {...field} id="mail" label="E-mail" placeholder="voce@empresa.com.br" extra={{ type: "email", autoComplete: "email" }} />
                <Input
                  {...field}
                  id="site"
                  label={
                    <>
                      Site <em>(opcional)</em>
                    </>
                  }
                  placeholder="www.sualoja.com.br"
                  extra={{ autoComplete: "url" }}
                />
              </div>
            )}

            {step === 4 && (
              <div className="mf-step mf-done" style={stepStyle} key="s4" role="status">
                <svg className="mf-check" viewBox="0 0 96 96" aria-hidden="true">
                  <circle className="c" cx="48" cy="48" r="44" />
                  <path className="k" d="M30 49l12 12 25-26" />
                </svg>
                <h3>{cadastro.doneTitle}</h3>
                <p>{cadastro.doneText}</p>
                <div className="mf-confetti" aria-hidden="true">
                  {confetti.map((style, i) => (
                    <i key={i} style={style} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {step < 4 && (
            <div className="mf-nav">
              {step > 1 && (
                <button type="button" className="mf-back" onClick={() => go(step - 1)}>
                  Voltar
                </button>
              )}
              <button type="submit" className="pill mf-next" disabled={!stepValid(step)}>
                {step === 3 ? "Enviar cadastro" : "Continuar"}
              </button>
              <span className="mf-time">{cadastro.time}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
