import { Feather, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import BottomNav from "../component/BottomNav";
import Header from "../component/Header";
import InvoiceRow from "../component/InvoiceRow";
import {
  selectAllInvoice,
  selectInvoiceIds,
  useGetInvoiceDataQuery,
} from "../Features/invoice/invoiceSlice";

export type invoiceItem = {
  id: string;
  createdAt: string;
  clientName: string;
  items: [];
  discount: string;
  discountValue: number;
  note: string;
  toatalAmount: number;
  finalTotal: number;
};

export default function invoice() {
  const [searchClientName, setSearchClientName] = useState("");
  const { isLoading, isError, isFetching, refetch } = useGetInvoiceDataQuery();

  const invoiceIds = useSelector(selectInvoiceIds);
  const invoices = useSelector(selectAllInvoice);

  const filteredId = invoices
    .filter((invoice) =>
      invoice.clientName.toLowerCase().includes(searchClientName.toLowerCase()),
    )
    .map((invoice) => invoice.id);

  return (
    <View style={styles.container}>
      <Header />
      {/* the search Invoice by client name */}
      <View style={styles.searchContainer}>
        <Feather
          name="search"
          size={20}
          color="gray"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Client name"
          value={searchClientName}
          onChangeText={setSearchClientName}
          placeholderTextColor="gray"
        />
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color="#0A84FF" />
      ) : isError ? (
        <View>
          <Text style={{ textAlign: "center", marginTop: 24, color: "#666" }}>
            Failed to load Invoice. Please try again later.
          </Text>

          <View>
            {isFetching ? (
              <ActivityIndicator size="small" color="#0A84FF" />
            ) : (
              <TouchableOpacity onPress={refetch}>
                <Text>Refetch</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ) : invoiceIds.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 24, color: "#666" }}>
          No Invoice created. Tap the + button to add new items.
        </Text>
      ) : (
        <FlatList
          data={filteredId}
          keyExtractor={(item) => item.toString()}
          renderItem={({ item }) => <InvoiceRow invoiceId={item} />}
        />
      )}

      {/* Add create invoice form navigation button */}

      <TouchableOpacity
        onPress={() => router.push("../addInvoiceForm")}
        style={styles.addButton}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingBottom: 120,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 10,
    paddingHorizontal: 10,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "black",
  },
  addButton: {
    position: "absolute",
    bottom: 150,
    right: 30,
    backgroundColor: "#0A84FF",
    width: 65,
    height: 65,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    zIndex: 10,
  },
});
