import { View, TextInput, Text } from "react-native";

interface RevenuesProps {
  revenueA: string;
  revenueB: string;
  onChangeRevenueA: (value: string) => void;
  onChangeRevenueB: (value: string) => void;
  percentRevenueA: number;
  percentRevenueB: number;
  totalRevenue: number;
}

export default function Revenues({
  revenueA,
  revenueB,
  onChangeRevenueA,
  onChangeRevenueB,
  percentRevenueA,
  percentRevenueB,
  totalRevenue,
}: RevenuesProps) {
  return (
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
          <Text>Personne A (€)</Text>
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
          <Text>Personne B (€)</Text>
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
  );
}
