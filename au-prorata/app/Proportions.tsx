import { View, Text, TextInput } from "react-native";

interface ProportionsProps {
  percentExpenseA: number;
  percentExpenseB: number;
}

export default function Proportions({
  percentExpenseA,
  percentExpenseB,
}: ProportionsProps) {
  const formattedPercentExpenseA = isNaN(percentExpenseA)
    ? "0.00€"
    : `${percentExpenseA.toFixed(2)}€`;
  const formattedPercentExpenseB = isNaN(percentExpenseB)
    ? "0.00€"
    : `${percentExpenseB.toFixed(2)}€`;

  return (
    <View style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <Text style={{ fontWeight: "bold" }}>Proportions</Text>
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
            readOnly={true}
            value={formattedPercentExpenseA}
            style={{
              borderColor: "black",
              borderWidth: 2,
              width: 100,
              backgroundColor: "#e0e0e0",
            }}
          />
        </View>

        <View style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Text>Personne B</Text>
          <TextInput
            readOnly={true}
            value={formattedPercentExpenseB}
            style={{
              borderColor: "black",
              borderWidth: 2,
              width: 100,
              backgroundColor: "#e0e0e0",
            }}
          />
        </View>
      </View>
    </View>
  );
}
