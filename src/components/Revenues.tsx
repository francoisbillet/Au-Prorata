import React from "react";

type RevenuesProps = {
  revenueA: string;
  revenueB: string;
  onChangeRevenueA: (value: string) => void;
  onChangeRevenueB: (value: string) => void;
  percentRevenueA: number;
  percentRevenueB: number;
  totalRevenue: number;
};

export const Revenues: React.FC<RevenuesProps> = ({
  revenueA,
  revenueB,
  onChangeRevenueA,
  onChangeRevenueB,
  percentRevenueA,
  percentRevenueB,
  totalRevenue,
}) => {
  const formattedPercentA = (Number(percentRevenueA || 0) * 100).toFixed(2);
  const formattedPercentB = (Number(percentRevenueB || 0) * 100).toFixed(2);

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/60 px-4 py-4 sm:px-5 sm:py-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base sm:text-lg font-semibold text-emerald-900">
          Revenus du couple
        </h2>
        <span className="text-[11px] sm:text-xs font-medium text-emerald-700">
          Pour un mois, net après impôts
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-5 sm:gap-8">
        <div className="flex flex-1 flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-700">
            Personne A
          </label>
          <input
            type="number"
            inputMode="decimal"
            className="w-full sm:w-40 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm text-right text-slate-900 shadow-[0_1px_0_rgba(15,23,42,0.04)] focus:outline-none focus:ring-2 focus:ring-emerald-500/80 focus:border-emerald-500"
            value={revenueA}
            onChange={(e) => onChangeRevenueA(e.target.value)}
          />
          {revenueA && (
            <span className="text-xs font-medium text-emerald-700">
              ({formattedPercentA}%)
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-700">
            Personne B
          </label>
          <input
            type="number"
            inputMode="decimal"
            className="w-full sm:w-40 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm text-right text-slate-900 shadow-[0_1px_0_rgba(15,23,42,0.04)] focus:outline-none focus:ring-2 focus:ring-emerald-500/80 focus:border-emerald-500"
            value={revenueB}
            onChange={(e) => onChangeRevenueB(e.target.value)}
          />
          {revenueB && (
            <span className="text-xs font-medium text-emerald-700">
              ({formattedPercentB}%)
            </span>
          )}
        </div>
      </div>

      <p className="mt-1 text-xs sm:text-sm text-slate-700">
        Total mensuel du couple&nbsp;:{" "}
        <span className="font-semibold text-slate-900">{totalRevenue}€</span>
      </p>
    </section>
  );
};

