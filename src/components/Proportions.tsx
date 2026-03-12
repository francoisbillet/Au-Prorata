import React from "react";

type ProportionsProps = {
  percentExpenseA: number;
  percentExpenseB: number;
};

export const Proportions: React.FC<ProportionsProps> = ({
  percentExpenseA,
  percentExpenseB,
}) => {
  const total = percentExpenseA + percentExpenseB;
  const shareA = total ? (percentExpenseA / total) * 100 : 0;
  const shareB = total ? (percentExpenseB / total) * 100 : 0;

  const formattedA = Number.isNaN(percentExpenseA)
    ? "0.00€"
    : `${percentExpenseA.toFixed(2)}€`;
  const formattedB = Number.isNaN(percentExpenseB)
    ? "0.00€"
    : `${percentExpenseB.toFixed(2)}€`;

  const inputClassName =
    "w-full sm:w-40 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-right text-emerald-950";

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/80 px-4 py-4 sm:px-5 sm:py-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base sm:text-lg font-semibold text-emerald-950">
          Répartition proposée
        </h2>
        <span className="text-[11px] sm:text-xs font-medium text-emerald-700">
          À verser par chacun
        </span>
      </div>

      <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-emerald-100">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
          style={{ width: `${shareA || 0}%` }}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
        <div className="flex flex-1 flex-col gap-1.5">
          <span className="text-xs font-medium text-emerald-900">
            Personne A
          </span>
          <input className={inputClassName} readOnly value={formattedA} />
          {total > 0 && (
            <span className="text-[11px] text-emerald-800">
              soit {shareA.toFixed(1)}% du total
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1.5">
          <span className="text-xs font-medium text-emerald-900">
            Personne B
          </span>
          <input className={inputClassName} readOnly value={formattedB} />
          {total > 0 && (
            <span className="text-[11px] text-emerald-800">
              soit {shareB.toFixed(1)}% du total
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

