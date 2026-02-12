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
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-10">
        <header className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Au prorata
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Calcule la répartition des dépenses en fonction des revenus de
            chacun.
          </p>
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
    </main>
  );
};

export default App;

