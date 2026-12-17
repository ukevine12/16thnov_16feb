
import { StyleSheet, Text, View } from "react-native";

type InfoRowProps = {
  label: string;
  value: string;
};

export default function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 13,
    borderBottomColor: "#E2E8F0",
  },
  label: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#0e0e0e",
  },
  value: {
    color: "#353537",
    fontSize: 14,
  },
});
