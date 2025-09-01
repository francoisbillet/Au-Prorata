import { View, TextInput, Text } from "react-native";

interface ExpensesProps {
  rent: string;
  internet: string;
  gaz: string;
  electricity: string;
  insurance: string;
  onChangeRent: (value: string) => void;
  onChangeInternet: (value: string) => void;
  onChangeGaz: (value: string) => void;
  onChangeElectricity: (value: string) => void;
  onChangeInsurance: (value: string) => void;
  totalExpenses: number;
}

export default function Expenses({
  rent,
  internet,
  gaz,
  electricity,
  insurance,
  onChangeRent,
  onChangeInternet,
  onChangeGaz,
  onChangeElectricity,
  onChangeInsurance,
  totalExpenses,
}: ExpensesProps) {
  return (
    <View style={{ display: "flex", alignItems: "flex-end", gap: 5 }}>
      <Text style={{ fontWeight: "bold", alignSelf: "center" }}>Dépenses</Text>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Text>Loyer (€)</Text>
        <TextInput
          inputMode="numeric"
          onChangeText={onChangeRent}
          value={rent}
          style={{ borderColor: "black", borderWidth: 2, width: 100 }}
        />
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Text>Internet (€)</Text>
        <TextInput
          inputMode="numeric"
          onChangeText={onChangeInternet}
          value={internet}
          style={{ borderColor: "black", borderWidth: 2, width: 100 }}
        />
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Text>Gaz (€)</Text>
        <TextInput
          inputMode="numeric"
          onChangeText={onChangeGaz}
          value={gaz}
          style={{ borderColor: "black", borderWidth: 2, width: 100 }}
        />
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Text>Électricité (€)</Text>
        <TextInput
          inputMode="numeric"
          onChangeText={onChangeElectricity}
          value={electricity}
          style={{ borderColor: "black", borderWidth: 2, width: 100 }}
        />
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Text>Assurance (€)</Text>
        <TextInput
          inputMode="numeric"
          onChangeText={onChangeInsurance}
          value={insurance}
          style={{ borderColor: "black", borderWidth: 2, width: 100 }}
        />
      </View>

      <Text
        style={{ fontStyle: "italic", alignSelf: "center" }}
      >{`Total: ${totalExpenses}€`}</Text>
    </View>
  );
}
