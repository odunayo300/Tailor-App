import { StyleSheet, Text, View } from "react-native";

import { formatCurrency } from "../utils/formatCurrency";

interface Props {
  items?: any[];
}

export default function InvoiceTable({ items = [] }: Props) {
  return (
    <View style={styles.container}>
      {/* Table Header */}

      <View style={styles.headerRow}>
        <Text style={[styles.headerText, { flex: 2 }]}>Description</Text>

        <Text style={styles.headerText}>Qty</Text>

        <Text style={styles.headerText}>Price</Text>

        <Text style={styles.headerText}>Amount</Text>
      </View>

      {/* Table Body */}

      {items.map((item) => (
        <View key={item.id} style={styles.bodyRow}>
          <View style={{ flex: 2 }}>
            <Text style={styles.itemName}>{item.description}</Text>
          </View>

          <Text style={styles.cell}>{item.quantity}</Text>

          <Text style={styles.cell}>{formatCurrency(item.price)}</Text>

          <Text style={styles.cell}>{formatCurrency(item.amount)}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,

    borderWidth: 1,

    borderColor: "#E5E7EB",

    borderRadius: 10,

    overflow: "hidden",
  },

  headerRow: {
    flexDirection: "row",

    backgroundColor: "#1565D8",

    paddingVertical: 14,

    paddingHorizontal: 12,
  },

  headerText: {
    flex: 1,

    color: "#fff",

    fontWeight: "500",

    textAlign: "center",
  },

  bodyRow: {
    flexDirection: "row",

    alignItems: "center",

    paddingVertical: 15,

    paddingHorizontal: 12,

    borderBottomWidth: 1,

    borderBottomColor: "#F1F5F9",
  },

  itemName: {
    fontWeight: "400",

    fontSize: 12,

    color: "#222",
  },

  description: {
    color: "#777",

    fontSize: 13,

    marginTop: 2,
  },

  cell: {
    flex: 1,
    textAlign: "center",
    color: "#222",
    fontSize: 10,
  },
});
