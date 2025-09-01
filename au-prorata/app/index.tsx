import { useState } from "react";
import { ScrollView, View } from "react-native";
import Revenues from "./Revenues";
import Expenses from "./Expenses";
import Proportions from "./Proportions";

export default function Index() {
  const [revenueA, onChangeRevenueA] = useState("");
  const [revenueB, onChangeRevenueB] = useState("");

  const [rent, onChangeRent] = useState("1235");
  const [internet, onChangeInternet] = useState("23.99");
  const [gaz, onChangeGaz] = useState("70.07");
  const [electricity, onChangeElectricity] = useState("19.20");
  const [insurance, onChangeInsurance] = useState("18.59");

  const totalExpenses =
    Number(rent) +
    Number(internet) +
    Number(gaz) +
    Number(electricity) +
    Number(insurance);

  const totalRevenue = Number(revenueA) + Number(revenueB);
  const percentRevenueA = Number(revenueA) / totalRevenue;
  const percentRevenueB = Number(revenueB) / totalRevenue;

  const percentExpenseA = percentRevenueA * Number(totalExpenses);
  const percentExpenseB = percentRevenueB * Number(totalExpenses);

  return (
    <ScrollView>
      <View
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 40,
          padding: 10,
        }}
      >
        <Revenues
          revenueA={revenueA}
          revenueB={revenueB}
          onChangeRevenueA={onChangeRevenueA}
          onChangeRevenueB={onChangeRevenueB}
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
          onChangeRent={onChangeRent}
          onChangeInternet={onChangeInternet}
          onChangeGaz={onChangeGaz}
          onChangeElectricity={onChangeElectricity}
          onChangeInsurance={onChangeInsurance}
          totalExpenses={totalExpenses}
        />

        <Proportions
          percentExpenseA={percentExpenseA}
          percentExpenseB={percentExpenseB}
        />
      </View>
    </ScrollView>
  );
}
