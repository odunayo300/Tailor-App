import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAppSelector } from "../Features/hooks";
import { selectInvoiceById } from "../Features/invoice/invoiceSlice";

export default function InvoiceRow({ invoiceId }: { invoiceId: string }) {
  const invoice = useAppSelector((state) =>
    selectInvoiceById(state, invoiceId),
  );
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push(`/invoiceDetails/${invoice.id}` as unknown as any)
      }
      activeOpacity={0.8}
    >
      {/* Client Info */}
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{invoice.clientName}</Text>
        <Text style={styles.date}>
          {" "}
          {format(new Date(invoice.createdAt), "dd/MM/yyyy")}
        </Text>
      </View>

      {/* Delete button (red) */}
      <TouchableOpacity
        style={styles.iconButton}
        // onPress={() => onPressDelete(item)}
      >
        <Ionicons name="trash" size={22} color="red" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    marginBottom: 12,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  date: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  iconButton: {
    marginHorizontal: 6,
  },
});
