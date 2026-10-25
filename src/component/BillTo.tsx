import { StyleSheet, Text, View } from "react-native";

interface Props {
  invoiceDetails: any;
}

export default function BillTo({ invoiceDetails }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bill To</Text>

      <Text style={styles.customerName}>{invoiceDetails.clientName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,

    padding: 10,

    backgroundColor: "#F8FAFC",

    borderRadius: 10,

    borderLeftWidth: 5,

    borderLeftColor: "#1565D8",
  },

  title: {
    fontSize: 15,

    fontWeight: "700",

    color: "#1565D8",

    marginBottom: 10,
  },

  customerName: {
    fontSize: 12,

    fontWeight: "700",

    color: "#222",

    marginBottom: 8,
  },

  info: {
    fontSize: 12,

    color: "#555",

    lineHeight: 24,
  },
});
