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
    "w-28 sm:w-32 border-2 border-slate-800 rounded-md px-2 py-1 text-sm text-right";
  const rowClassName =
    "flex flex-row items-center justify-between gap-3 text-sm text-slate-800";

  return (
    <section className="flex flex-col gap-3 items-stretch">
      <h2 className="text-lg sm:text-xl font-semibold text-center">
        Dépenses
      </h2>

      <div className="flex flex-col gap-2 max-w-md self-end w-full">
        <div className={rowClassName}>
          <span>Loyer (€)</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={rent}
            onChange={(e) => onChangeRent(e.target.value)}
          />
        </div>

        <div className={rowClassName}>
          <span>Internet (€)</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={internet}
            onChange={(e) => onChangeInternet(e.target.value)}
          />
        </div>

        <div className={rowClassName}>
          <span>Gaz (€)</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={gaz}
            onChange={(e) => onChangeGaz(e.target.value)}
          />
        </div>

        <div className={rowClassName}>
          <span>Électricité (€)</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={electricity}
            onChange={(e) => onChangeElectricity(e.target.value)}
          />
        </div>

        <div className={rowClassName}>
          <span>Assurance (€)</span>
          <input
            type="number"
            inputMode="decimal"
            className={inputClassName}
            value={insurance}
            onChange={(e) => onChangeInsurance(e.target.value)}
          />
        </div>
      </div>

      <p className="text-sm italic text-slate-700 text-center mt-2">
        Total: <span className="font-semibold">{totalExpenses}€</span>
      </p>
    </section>
  );
};

