import React, { useMemo, useState } from "react";
import { Revenues } from "./components/Revenues";
import { Expenses } from "./components/Expenses";
import { Proportions } from "./components/Proportions";

const App: React.FC = () => {
  const [revenueA, setRevenueA] = useState("");
  const [revenueB, setRevenueB] = useState("");

  const [rent, setRent] = useState("1235");
  const [internet, setInternet] = useState("23.99");
  const [gaz, setGaz] = useState("70.07");
  const [electricity, setElectricity] = useState("19.20");
  const [insurance, setInsurance] = useState("18.59");

  const totalExpenses = useMemo(
    () =>
      Number(rent || 0) +
      Number(internet || 0) +
      Number(gaz || 0) +
      Number(electricity || 0) +
      Number(insurance || 0),
    [rent, internet, gaz, electricity, insurance]
  );

  const totalRevenue = useMemo(
    () => Number(revenueA || 0) + Number(revenueB || 0),
    [revenueA, revenueB]
  );

  const percentRevenueA = useMemo(() => {
    if (!totalRevenue) return 0;
    return Number(revenueA || 0) / totalRevenue;
  }, [revenueA, totalRevenue]);

  const percentRevenueB = useMemo(() => {
    if (!totalRevenue) return 0;
    return Number(revenueB || 0) / totalRevenue;
  }, [revenueB, totalRevenue]);

  const percentExpenseA = useMemo(
    () => percentRevenueA * Number(totalExpenses || 0),
    [percentRevenueA, totalExpenses]
  );
  const percentExpenseB = useMemo(
    () => percentRevenueB * Number(totalExpenses || 0),
    [percentRevenueB, totalExpenses]
  );

  return (
    <main className="min-h-screen flex items-start justify-center bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 px-4 py-8 sm:py-12">
      <div className="relative w-full max-w-3xl">
        <div className="pointer-events-none absolute inset-x-10 -top-10 h-40 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative w-full rounded-3xl bg-white/95 border border-emerald-100 shadow-[0_18px_45px_rgba(15,23,42,0.55)] px-5 py-6 sm:px-8 sm:py-8 flex flex-col gap-10">
          <header className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-medium tracking-tight text-emerald-700">
                  Au prorata
                </span>
              </div>
              <span className="hidden text-xs font-medium text-emerald-800 sm:inline-flex">
                Pensée pour les couples
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Répartissez vos dépenses&nbsp;équitablement
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Indiquez les revenus de chacun et vos charges communes.
                L&apos;application calcule automatiquement qui doit payer
                quelle part, au prorata des revenus.
              </p>
            </div>
          </header>

          <Revenues
            revenueA={revenueA}
            revenueB={revenueB}
            onChangeRevenueA={setRevenueA}
            onChangeRevenueB={setRevenueB}
            percentRevenueA={percentRevenueA}
            percentRevenueB={percentRevenueB}
            totalRevenue={totalRevenue}
          />

          <Expenses
            rent={rent}
            internet={internet}
            gaz={gaz}
            electricity={electricity}
            insurance={insurance}
            onChangeRent={setRent}
            onChangeInternet={setInternet}
            onChangeGaz={setGaz}
            onChangeElectricity={setElectricity}
            onChangeInsurance={setInsurance}
            totalExpenses={totalExpenses}
          />

          <Proportions
            percentExpenseA={percentExpenseA}
            percentExpenseB={percentExpenseB}
          />
        </div>
      </div>
    </main>
  );
};

export default App;

