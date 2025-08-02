import { useState } from "react";
import { Text, TextInput, View } from "react-native";

export default function Index() {
  const [revenueA, onChangeRevenueA] = useState("");
  const [revenueB, onChangeRevenueB] = useState("");
  const [expenses, onChangeExpenses] = useState("");

  const totalRevenue = Number(revenueA) + Number(revenueB);
  const percentRevenueA = Number(revenueA) / totalRevenue;
  const percentRevenueB = Number(revenueB) / totalRevenue;

  const percentExpenseA = percentRevenueA * Number(expenses);
  const percentExpenseB = percentRevenueB * Number(expenses);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 40,
      }}
    >
      <View style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <Text style={{ fontWeight: "bold" }}>Revenus</Text>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 20,
          }}
        >
          <View style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Text>Personne A</Text>
            <TextInput
              inputMode="numeric"
              onChangeText={onChangeRevenueA}
              value={revenueA}
              style={{ borderColor: "black", borderWidth: 2, width: 100 }}
            />
            {revenueA && (
              <Text>{`(${Number(percentRevenueA * 100).toFixed(2)}%)`}</Text>
            )}
          </View>

          <View style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Text>Personne B</Text>
            <TextInput
              inputMode="numeric"
              onChangeText={onChangeRevenueB}
              value={revenueB}
              style={{ borderColor: "black", borderWidth: 2, width: 100 }}
            />
            {revenueB && (
              <Text>{`(${Number(percentRevenueB * 100).toFixed(2)}%)`}</Text>
            )}
          </View>
        </View>
        <Text style={{ fontStyle: "italic" }}>{`Total: ${totalRevenue}€`}</Text>
      </View>

      <View style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <Text style={{ fontWeight: "bold" }}>Dépenses</Text>
        <TextInput
          inputMode="numeric"
          onChangeText={onChangeExpenses}
          value={expenses}
          style={{ borderColor: "black", borderWidth: 2, width: 100 }}
        />
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            gap: 80,
          }}
        >
          {expenses && revenueA && (
            <Text>{`(${percentExpenseA.toFixed(2)}€)`}</Text>
          )}
          {expenses && revenueB && (
            <Text>{`(${percentExpenseB.toFixed(2)}€)`}</Text>
          )}
        </View>
      </View>
    </View>
  );
}
