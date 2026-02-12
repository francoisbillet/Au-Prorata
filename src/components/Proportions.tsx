import React from "react";

type ProportionsProps = {
  percentExpenseA: number;
  percentExpenseB: number;
};

export const Proportions: React.FC<ProportionsProps> = ({
  percentExpenseA,
  percentExpenseB,
}) => {
  const formattedA = Number.isNaN(percentExpenseA)
    ? "0.00€"
    : `${percentExpenseA.toFixed(2)}€`;
  const formattedB = Number.isNaN(percentExpenseB)
    ? "0.00€"
    : `${percentExpenseB.toFixed(2)}€`;

  const inputClassName =
    "w-28 sm:w-32 border-2 border-slate-800 rounded-md px-2 py-1 text-sm bg-slate-100 text-right";

  return (
    <section className="flex flex-col items-center gap-4">
      <h2 className="text-lg sm:text-xl font-semibold">Proportions</h2>

      <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-slate-700">Personne A</span>
          <input className={inputClassName} readOnly value={formattedA} />
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-slate-700">Personne B</span>
          <input className={inputClassName} readOnly value={formattedB} />
        </div>
      </div>
    </section>
  );
};

