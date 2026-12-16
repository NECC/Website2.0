"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { FaArrowRight, FaCheck } from "react-icons/fa6";
import { FiCoffee, FiGift, FiPercent, FiShoppingBag } from "react-icons/fi";
import type { IconType } from "react-icons";
import { Reveal, MotionProvider } from "../components/motion";

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

type BaseField = {
  /** Nome do campo no Google Forms (ex.: "entry.123456") */
  entry: string;
  label: string;
  hint?: string;
  required?: boolean;
};

type TextField = BaseField & {
  kind: "text" | "email" | "tel";
  placeholder?: string;
  autoComplete?: string;
};

type ChoiceField = BaseField & {
  kind: "radio" | "checkbox";
  options: string[];
  /** Mostra a opção "Outra" com campo de texto (igual ao Google Forms) */
  allowOther?: boolean;
};

type FormField = TextField | ChoiceField;

type FormConfig = {
  /** URL .../formResponse do Google Form */
  action: string;
  submitLabel: string;
  fields: FormField[];
};

// ---------------------------------------------------------------------------
// Perguntas do Google Form
// ---------------------------------------------------------------------------

/*
 * Os IDs "entry.XXXX" vêm dos Google Forms originais.
 * Se alguém editar uma pergunta no Google Forms (ou criar uma nova),
 * é preciso atualizar aqui o respetivo entry ID.
 *
 * Para os obter: abrir o form, "Obter link pré-preenchido", preencher
 * tudo e copiar o link — cada campo aparece como entry.XXXX=valor.
 */

const socioForm: FormConfig = {
  action:
    "https://docs.google.com/forms/d/e/1FAIpQLSdtfRnR2gwhfKwyexrOGna_niW74UzhrmkV_U_g1oxBhlUHJQ/formResponse",
  submitLabel: "Enviar pré-inscrição",
  fields: [
    {
      kind: "text",
      entry: "entry.1960999017",
      label: "Nome completo",
      required: true,
      autoComplete: "name",
    },
    {
      kind: "text",
      entry: "entry.309210050",
      label: "Número de aluno",
      required: true,
      placeholder: "a123456",
    },
    {
      kind: "email",
      entry: "entry.1811206165",
      label: "E-mail",
      required: true,
      autoComplete: "email",
    },
    {
      kind: "tel",
      entry: "entry.774262347",
      label: "Contacto telefónico",
      required: true,
      autoComplete: "tel",
      placeholder: "912 345 678",
    },
    {
      kind: "radio",
      entry: "entry.1125820345",
      label: "Curso que frequentas",
      required: true,
      options: ["LCC"],
      allowOther: true,
    },
    {
      kind: "text",
      entry: "entry.970359631",
      label: "Localidade",
      autoComplete: "address-level2",
    },
    {
      kind: "radio",
      entry: "entry.1338049499",
      label: "Método de pagamento",
      required: true,
      options: ["MBWAY", "Numerário"],
    },
  ],
};

// ---------------------------------------------------------------------------
// Página
// ---------------------------------------------------------------------------

const vantagens: { Icon: IconType; title: string; text: string }[] = [
  {
    Icon: FiPercent,
    title: "Parcerias",
    text: "Descontos nos nossos parceiros em Braga",
  },
  {
    Icon: FiCoffee,
    title: "Jantares e snacks",
    text: "Preços exclusivos para sócios",
  },
  {
    Icon: FiShoppingBag,
    title: "Merchandising",
    text: "Vantagens na compra de merch",
  },
  {
    Icon: FiGift,
    title: "Kit de Sócio",
    text: "E outras ofertas ao longo do ano",
  },
];

function MbwayInfo() {
  return (
    <p className="text-sm leading-relaxed text-[#D0E1F3]">
      Envia 10€ para{" "}
      <a
        href="tel:+351934415133"
        className="font-semibold whitespace-nowrap text-white underline decoration-[#3B9EFF]/60 underline-offset-4 hover:decoration-[#3B9EFF]"
      >
        +351 934 415 133
      </a>{" "}
      (Dinis Peixoto), com o teu nome e número mecanográfico na descrição ou
      passa na sala 1.03 do Edifício 7 para pagar em numerário.
    </p>
  );
}

export default function SocioPage() {
  return (
    <MotionProvider>
      <main className="bg-[#161E2E]">
        <div className="mx-auto w-full max-w-400 px-6 pt-16 pb-16 sm:px-10 lg:px-16 lg:pb-20">
          {/* Cabeçalho */}
          <header className="mb-10 sm:mb-14">
            <div className="sm:hidden">
              <Reveal y={30} onLoad>
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-linear-to-r from-transparent to-[#38547A]" />
                  <h1 className="text-center text-3xl font-extrabold uppercase tracking-tight text-white">
                    Torna-te sócio
                  </h1>
                  <div className="h-px flex-1 bg-linear-to-l from-transparent to-[#38547A]" />
                </div>
              </Reveal>
            </div>

            <div className="hidden items-center gap-6 sm:flex">
              <Reveal y={30} onLoad>
                <h1 className="shrink-0 text-4xl font-extrabold uppercase tracking-tight text-white lg:text-5xl">
                  Torna-te sócio
                </h1>
              </Reveal>
              <div className="h-0.5 flex-1 bg-linear-to-r from-[#38547A] to-transparent" />
            </div>
          </header>

          {/* Mobile: blocos empilhados | Desktop: um painel dividido ao meio */}
          <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-0 lg:overflow-hidden lg:rounded-3xl lg:border lg:border-white/10">
            {/* Mobile: informação (igual à versão anterior) */}
            <Reveal y={30} onLoad delay={0.05} className="lg:hidden">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4 text-base leading-relaxed text-[#D0E1F3]">
                  <p>
                    Por apenas <strong className="text-white">10€</strong>{" "}
                    tornas-te sócio do NECC e tens acesso às nossas parcerias,
                    preços exclusivos nos jantares e nos snacks, vantagens no
                    merch, um kit de boas-vindas e muito mais!
                  </p>
                  <p className="text-[#92B4D4]">
                    Preenche a pré-inscrição e passa pela sala do NECC (DI, sala
                    1.03) para levantares o teu kit de sócio.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#3B9EFF]/20 bg-linear-to-br from-[#15428C] to-[#19283F] p-5 sm:p-6">
                  <h2 className="mb-2 text-base font-bold text-white">
                    Pagamento por MBWAY
                  </h2>
                  <MbwayInfo />
                </div>

                <p className="text-sm text-[#92B4D4]">
                  Dúvidas? Contacta-nos por{" "}
                  <a
                    href="mailto:necc@di.uminho.pt"
                    className="text-white underline decoration-[#92B4D4]/40 underline-offset-4 hover:decoration-white"
                  >
                    necc@di.uminho.pt
                  </a>{" "}
                  ou aparece na sala do NECC (DI, sala 1.03).
                </p>
              </div>
            </Reveal>

            {/* Desktop: metade esquerda (cartão, preço e vantagens) */}
            <Reveal y={30} onLoad delay={0.05} className="hidden lg:block">
              <aside className="group relative flex h-full flex-col gap-10 overflow-hidden bg-linear-to-br from-[#15428C] to-[#19283F] p-10 xl:p-12">
                {/* brilho decorativo */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[#3B9EFF]/20 blur-3xl"
                />

                {/* Cartão, preço e vantagens: centrados no espaço livre do painel */}
                <div className="relative flex flex-1 flex-col items-center justify-center gap-10">
                  <Image
                    src="/card.png"
                    alt="Cartão de sócio do NECC"
                    width={400}
                    height={250}
                    className="pointer-events-none h-auto w-full max-w-80 -rotate-6 object-contain drop-shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105"
                  />

                  <span className="font-orbitron text-6xl leading-none font-extrabold text-white">
                    10€
                  </span>

                  <ul className="flex w-fit flex-col gap-5">
                    {vantagens.map(({ Icon, title, text }) => (
                      <li key={title} className="flex items-center gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lg text-white">
                          <Icon />
                        </span>
                        <div>
                          <h2 className="text-sm font-bold text-white">
                            {title}
                          </h2>
                          <p className="text-sm text-[#D0E1F3]/80">{text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative flex flex-col gap-4 border-t border-white/15 pt-8">
                  <h2 className="text-xs font-bold tracking-widest text-[#92B4D4] uppercase">
                    Pagamento por MBWAY
                  </h2>
                  <MbwayInfo />
                </div>
              </aside>
            </Reveal>

            {/* Formulário (metade direita em desktop) */}
            <Reveal
              y={30}
              onLoad
              delay={0.15}
              className="lg:bg-[#1A2436] lg:p-10 xl:p-14"
            >
              <div className="mb-8 hidden lg:block">
                <h2 className="text-2xl font-bold text-white">Pré-inscrição</h2>
                <p className="mt-2 text-base text-[#92B4D4]">
                  Preenche os teus dados e passa pela sala do NECC (DI, sala
                  1.03) para levantar o teu kit de sócio.
                </p>
              </div>

              <GoogleForm
                config={socioForm}
                className="lg:rounded-none lg:border-0 lg:bg-none lg:p-0"
              />

              <div className="mt-8 hidden border-t border-white/10 pt-6 lg:block">
                <p className="text-sm text-[#92B4D4]">
                  Dúvidas? Contacta-nos por{" "}
                  <a
                    href="mailto:necc@di.uminho.pt"
                    className="text-white underline decoration-[#92B4D4]/40 underline-offset-4 hover:decoration-white"
                  >
                    necc@di.uminho.pt
                  </a>{" "}
                  ou aparece na sala do NECC (DI, sala 1.03).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </main>
    </MotionProvider>
  );
}

// ---------------------------------------------------------------------------
// Formulário (envia as respostas para o Google Form)
// ---------------------------------------------------------------------------

const isChoice = (f: FormField): f is ChoiceField =>
  f.kind === "radio" || f.kind === "checkbox";

const OTHER = "__other_option__";

type Status = "idle" | "sending" | "sent" | "error";
type Values = Record<string, string | string[]>;

const inputClass =
  "min-h-11 w-full rounded-lg border border-[#92B4D4]/25 bg-white/5 px-4 py-2.5 text-base text-white placeholder:text-white/30 transition-colors duration-200 hover:border-[#92B4D4]/45 focus:border-[#3B9EFF] focus:bg-white/8 focus:outline-none aria-invalid:border-red-400/70";

function FieldLabel({
  htmlFor,
  label,
  required,
  hint,
  as = "label",
}: {
  htmlFor?: string;
  label: string;
  required?: boolean;
  hint?: string;
  as?: "label" | "legend";
}) {
  const Tag = as;
  return (
    <Tag htmlFor={as === "label" ? htmlFor : undefined} className="mb-2 block">
      <span className="text-sm font-semibold text-white">
        {label}
        {required && <span className="ml-1 text-[#3B9EFF]">*</span>}
      </span>
      {hint && (
        <span className="mt-0.5 block text-sm text-[#92B4D4]">{hint}</span>
      )}
    </Tag>
  );
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-300">
      {message}
    </p>
  );
}

function GoogleForm({
  config,
  className = "",
}: {
  config: FormConfig;
  /** Classes extra para a caixa do formulário */
  className?: string;
}) {
  const [values, setValues] = useState<Values>({});
  const [others, setOthers] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (entry: string, value: string | string[]) => {
    setValues((v) => ({ ...v, [entry]: value }));
    setErrors((e) => ({ ...e, [entry]: "" }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    for (const f of config.fields) {
      const v = values[f.entry];
      const empty = Array.isArray(v) ? v.length === 0 : !v?.toString().trim();

      if (f.required && empty) {
        next[f.entry] =
          f.kind === "radio" || f.kind === "checkbox"
            ? "Escolhe uma opção."
            : "Este campo é obrigatório.";
        continue;
      }
      if (f.kind === "email" && v && !/^\S+@\S+\.\S+$/.test(v as string)) {
        next[f.entry] = "Indica um e-mail válido.";
      }
      if (f.kind === "tel" && v && !/^\+?[\d\s()-]{9,}$/.test(v as string)) {
        next[f.entry] = "Indica um número de telefone válido.";
      }
      const picked = Array.isArray(v) ? v : [v];
      if (picked.includes(OTHER) && !others[f.entry]?.trim()) {
        next[f.entry] = "Escreve a tua resposta em “Outra”.";
      }
    }
    setErrors(next);
    return next;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    const first = config.fields.find((f) => found[f.entry]);
    if (first) {
      const el = document.getElementById(`field-${first.entry}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (el instanceof HTMLInputElement) el.focus({ preventScroll: true });
      return;
    }

    const body = new URLSearchParams();
    for (const f of config.fields) {
      const v = values[f.entry];
      if (v === undefined) continue;
      for (const item of Array.isArray(v) ? v : [v]) {
        if (item.trim()) body.append(f.entry, item.trim());
      }
      const picked = Array.isArray(v) ? v : [v];
      if (picked.includes(OTHER)) {
        body.append(`${f.entry}.other_option_response`, others[f.entry].trim());
      }
    }
    body.append("fvv", "1");
    body.append("pageHistory", "0");

    setStatus("sending");
    try {
      // O Google Forms não envia cabeçalhos CORS, por isso a resposta é
      // "opaca": não conseguimos lê-la, mas o pedido chega ao formulário.
      await fetch(config.action, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      setStatus("sent");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-2xl border border-[#3B9EFF]/30 bg-linear-to-br from-[#15428C] to-[#19283F] p-6 sm:p-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3B9EFF]/20 text-xl text-[#3B9EFF]">
          <FaCheck />
        </span>
        <h2 className="text-2xl font-bold text-white">Resposta enviada!</h2>
        <p className="max-w-md text-base leading-relaxed text-[#D0E1F3]">
          Obrigado! Recebemos a tua resposta e vamos entrar em contacto contigo
          em breve.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className={`flex flex-col gap-7 rounded-2xl border border-white/10 bg-linear-to-br from-[#233047] to-[#19283F] p-5 sm:p-8 ${className}`}
    >
      {config.fields.map((f) =>
        isChoice(f) ? (
          <ChoiceInput
            key={f.entry}
            field={f}
            value={values[f.entry]}
            other={others[f.entry] ?? ""}
            error={errors[f.entry]}
            onChange={(v) => set(f.entry, v)}
            onOtherChange={(t) => {
              setOthers((o) => ({ ...o, [f.entry]: t }));
              setErrors((e) => ({ ...e, [f.entry]: "" }));
            }}
          />
        ) : (
          <TextInput
            key={f.entry}
            field={f}
            value={(values[f.entry] as string) ?? ""}
            error={errors[f.entry]}
            onChange={(v) => set(f.entry, v)}
          />
        ),
      )}

      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          Não foi possível enviar. Verifica a tua ligação e tenta outra vez.
        </p>
      )}

      <div className="flex flex-col-reverse items-center justify-center gap-4 sm:flex-row">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#3B9EFF]/50 bg-[#3B9EFF]/15 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#3B9EFF] hover:bg-[#3B9EFF]/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92B4D4] disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? "A enviar…" : config.submitLabel}
          {status !== "sending" && <FaArrowRight />}
        </button>
      </div>
    </form>
  );
}

function TextInput({
  field,
  value,
  error,
  onChange,
}: {
  field: TextField;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const id = `field-${field.entry}`;
  return (
    <div>
      <FieldLabel
        htmlFor={id}
        label={field.label}
        required={field.required}
        hint={field.hint}
      />
      <input
        id={id}
        name={field.entry}
        type={field.kind}
        inputMode={field.kind === "tel" ? "tel" : undefined}
        autoComplete={field.autoComplete}
        placeholder={field.placeholder}
        required={field.required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error || undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
      />
      <ErrorText id={`${id}-error`} message={error} />
    </div>
  );
}

function ChoiceInput({
  field,
  value,
  other,
  error,
  onChange,
  onOtherChange,
}: {
  field: ChoiceField;
  value?: string | string[];
  other: string;
  error?: string;
  onChange: (v: string | string[]) => void;
  onOtherChange: (v: string) => void;
}) {
  const id = `field-${field.entry}`;
  const multi = field.kind === "checkbox";
  const selected = multi ? ((value as string[]) ?? []) : [value as string];
  const options = field.allowOther ? [...field.options, OTHER] : field.options;

  const toggle = (opt: string) => {
    if (!multi) return onChange(opt);
    onChange(
      selected.includes(opt)
        ? selected.filter((s) => s !== opt)
        : [...selected, opt],
    );
  };

  return (
    <fieldset
      id={id}
      aria-invalid={!!error || undefined}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <FieldLabel
        as="legend"
        label={field.label}
        required={field.required}
        hint={field.hint}
      />
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((opt) => {
          const checked = selected.includes(opt);
          const isOther = opt === OTHER;
          return (
            <label
              key={opt}
              className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-sm transition-colors duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#92B4D4] ${
                checked
                  ? "border-[#3B9EFF]/70 bg-[#3B9EFF]/12 text-white"
                  : "border-[#92B4D4]/25 bg-white/5 text-[#D0E1F3] hover:border-[#92B4D4]/45"
              } $}`}
            >
              <input
                type={multi ? "checkbox" : "radio"}
                name={field.entry}
                value={opt}
                checked={checked}
                onChange={() => toggle(opt)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center border transition-colors ${
                  multi ? "rounded" : "rounded-full"
                } ${
                  checked
                    ? "border-[#3B9EFF] bg-[#3B9EFF]"
                    : "border-[#92B4D4]/60"
                }`}
              >
                {checked &&
                  (multi ? (
                    <FaCheck className="text-[10px] text-[#161E2E]" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#161E2E]" />
                  ))}
              </span>
              {isOther ? (
                <span className="flex flex-1 items-center gap-3">
                  Outra
                  {checked && (
                    <input
                      type="text"
                      aria-label={`${field.label}: outra`}
                      placeholder="Qual?"
                      value={other}
                      autoFocus
                      onChange={(e) => onOtherChange(e.target.value)}
                      onClick={(e) => e.preventDefault()}
                      className="min-w-0 flex-1 border-b border-[#92B4D4]/40 bg-transparent py-1 text-white placeholder:text-white/30 focus:border-[#3B9EFF] focus:outline-none"
                    />
                  )}
                </span>
              ) : (
                opt
              )}
            </label>
          );
        })}
      </div>
      <ErrorText id={`${id}-error`} message={error} />
    </fieldset>
  );
}
