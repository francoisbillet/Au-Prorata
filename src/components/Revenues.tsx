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
    <section className="flex flex-col items-center gap-4">
      <h2 className="text-lg sm:text-xl font-semibold">Revenus</h2>

      <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
        <div className="flex flex-col items-center gap-2">
          <label className="text-sm font-medium text-slate-700">
            Personne A (€)
          </label>
          <input
            type="number"
            inputMode="decimal"
            className="w-28 sm:w-32 border-2 border-slate-800 rounded-md px-2 py-1 text-sm text-right"
            value={revenueA}
            onChange={(e) => onChangeRevenueA(e.target.value)}
          />
          {revenueA && (
            <span className="text-xs text-slate-600">
              ({formattedPercentA}%)
            </span>
          )}
        </div>

        <div className="flex flex-col items-center gap-2">
          <label className="text-sm font-medium text-slate-700">
            Personne B (€)
          </label>
          <input
            type="number"
            inputMode="decimal"
            className="w-28 sm:w-32 border-2 border-slate-800 rounded-md px-2 py-1 text-sm text-right"
            value={revenueB}
            onChange={(e) => onChangeRevenueB(e.target.value)}
          />
          {revenueB && (
            <span className="text-xs text-slate-600">
              ({formattedPercentB}%)
            </span>
          )}
        </div>
      </div>

      <p className="text-sm italic text-slate-700">
        Total: <span className="font-semibold">{totalRevenue}€</span>
      </p>
    </section>
  );
};

