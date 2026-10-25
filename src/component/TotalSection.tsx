import { StyleSheet, Text, View } from "react-native";

import { formatCurrency } from "../utils/formatCurrency";

interface Props {
  invoiceDetails: any;
}

export default function TotalSection({ invoiceDetails }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Sub Total</Text>

        <Text style={styles.value}>
          {formatCurrency(invoiceDetails.totalAmount)}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Discount ({invoiceDetails.discount})</Text>

        <Text style={styles.value}>
          - {formatCurrency(invoiceDetails.discountValue)}
        </Text>
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Grand Total</Text>

        <Text style={styles.totalValue}>
          {formatCurrency(invoiceDetails.finalTotal)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 25,

    alignSelf: "flex-end",

    width: "55%",
  },

  row: {
    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 12,
  },

  label: {
    fontSize: 12,

    color: "#444",

    fontWeight: "600",
  },

  value: {
    fontSize: 10,

    color: "#222",

    fontWeight: "600",
  },

  totalRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    backgroundColor: "#1565D8",

    paddingVertical: 14,

    paddingHorizontal: 16,

    borderRadius: 8,

    marginTop: 10,
  },

  totalLabel: {
    color: "#fff",

    fontWeight: "700",

    fontSize: 10,
  },

  totalValue: {
    color: "#fff",

    fontWeight: "700",

    fontSize: 12,
  },

  note: {
    marginTop: 30,

    color: "#666",

    fontSize: 10,

    textAlign: "center",

    lineHeight: 22,

    fontStyle: "italic",
  },
});
