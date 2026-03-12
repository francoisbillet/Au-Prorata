import React from "react";

type ExpensesProps = {
  rent: string;
  internet: string;
  gaz: string;
  electricity: string;
  insurance: string;
  onChangeRent: (value: string) => void;
  onChangeInternet: (value: string) => void;
  onChangeGaz: (value: string) => void;
  onChangeElectricity: (value: string) => void;
  onChangeInsurance: (value: string) => void;
  totalExpenses: number;
};

export const Expenses: React.FC<ExpensesProps> = ({
  rent,
  internet,
  gaz,
  electricity,
  insurance,
  onChangeRent,
  onChangeInternet,
  onChangeGaz,
  onChangeElectricity,
  onChangeInsurance,
  totalExpenses,
}) => {
  const inputClassName =
    "w-full sm:w-40 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-right text-slate-900 shadow-[0_1px_0_rgba(15,23,42,0.04)] focus:outline-none focus:ring-2 focus:ring-emerald-500/80 focus:border-emerald-500";
  const rowClassName =
    "flex flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-800";

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-4 sm:px-5 sm:py-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">
          Vos dépenses communes
        </h2>
        <span className="text-[11px] sm:text-xs font-medium text-slate-500">
          Montants mensuels, à partager
        </span>
      </div>

      <div className="flex flex-col gap-2.5 max-w-md self-end w-full">
        <div className={rowClassName}>
          <span className="truncate">Loyer</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={rent}
            onChange={(e) => onChangeRent(e.target.value)}
          />
        </div>

        <div className={rowClassName}>
          <span className="truncate">Internet</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={internet}
            onChange={(e) => onChangeInternet(e.target.value)}
          />
        </div>

        <div className={rowClassName}>
          <span className="truncate">Gaz</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={gaz}
            onChange={(e) => onChangeGaz(e.target.value)}
          />
        </div>

        <div className={rowClassName}>
          <span className="truncate">Électricité</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={electricity}
            onChange={(e) => onChangeElectricity(e.target.value)}
          />
        </div>

        <div className={rowClassName}>
          <span className="truncate">Assurance habitation</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={insurance}
            onChange={(e) => onChangeInsurance(e.target.value)}
          />
        </div>
      </div>

      <p className="mt-1 text-xs sm:text-sm text-slate-700 text-right">
        Total des charges&nbsp;:{" "}
        <span className="font-semibold text-slate-900">{totalExpenses}€</span>
      </p>
    </section>
  );
};

