"use client";

import { useId, useState } from "react";
import { ArrowIcon, PhoneIcon } from "@/components/site/logo";
import { asset } from "@/lib/asset";
import { TRIAL_CTA } from "@/lib/site";

/** Semanas por mês, em média (52 semanas / 12 meses). */
const WEEKS_PER_MONTH = 52 / 12;

const euro = new Intl.NumberFormat("pt-PT", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function toNumber(value: string, max: number): number {
  const n = Number(value.replace(",", "."));
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, max);
}

/**
 * Calculadora de chamadas perdidas. Os valores são os do visitante: os de
 * partida são só um exemplo para mostrar como funciona.
 */
export function MissedCallsCalculator({
  headingId,
  title = "Quanto custam as chamadas que ficam por atender?",
}: {
  headingId: string;
  title?: string;
}) {
  const [calls, setCalls] = useState("10");
  const [share, setShare] = useState("50");
  const [value, setValue] = useState("50");
  const id = useId();

  const perWeek =
    toNumber(calls, 10000) *
    (toNumber(share, 100) / 100) *
    toNumber(value, 100000);
  const perMonth = perWeek * WEEKS_PER_MONTH;
  const perYear = perWeek * 52;

  return (
    <div className="calc" aria-labelledby={headingId} role="group">
      <div className="calc__inputs">
        <h2 id={headingId} className="landing__h2 calc__title">
          {title}
        </h2>
        <p className="calc__hint">
          Ponha os números da sua clínica. Os que aparecem são só um exemplo.
        </p>

        <label className="calc__field" htmlFor={`${id}-calls`}>
          <span>Chamadas por atender numa semana</span>
          <input
            id={`${id}-calls`}
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            value={calls}
            onChange={e => setCalls(e.target.value)}
          />
        </label>

        <label className="calc__field" htmlFor={`${id}-share`}>
          <span>
            Dessas, quantas seriam marcações? <b>{toNumber(share, 100)}%</b>
          </span>
          <input
            id={`${id}-share`}
            type="range"
            min={0}
            max={100}
            step={5}
            value={share}
            onChange={e => setShare(e.target.value)}
          />
        </label>

        <label className="calc__field" htmlFor={`${id}-value`}>
          <span>Valor médio de uma consulta (€)</span>
          <input
            id={`${id}-value`}
            type="number"
            inputMode="decimal"
            min={0}
            step={5}
            value={value}
            onChange={e => setValue(e.target.value)}
          />
        </label>
      </div>

      <div className="calc__result" aria-live="polite">
        <p className="calc__label">Ficam por marcar, por mês</p>
        <p className="calc__big">{euro.format(perMonth)}</p>
        <dl className="calc__rows">
          <div>
            <dt>Por semana</dt>
            <dd>{euro.format(perWeek)}</dd>
          </div>
          <div>
            <dt>Por ano</dt>
            <dd>{euro.format(perYear)}</dd>
          </div>
        </dl>
        <p className="calc__note">
          Chamadas × marcações × valor da consulta. Uma consulta marcada também
          pode trazer as seguintes, que a conta não inclui.
        </p>
        <p className="calc__pitch">
          A Linea atende as chamadas que ficam por atender, de dia e de noite.
        </p>
        <a className="btn btn--primary" href={`${asset("/")}#pedido`}>
          <PhoneIcon />
          {TRIAL_CTA}
          <ArrowIcon />
        </a>
      </div>
    </div>
  );
}
