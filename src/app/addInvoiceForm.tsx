import { Ionicons } from "@expo/vector-icons";
import { nanoid } from "@reduxjs/toolkit";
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
import { SafeAreaView } from "react-native-safe-area-context";
import AddItemForm from "../component/AddItemForm";
import { useAddInvoiceMutation } from "../Features/invoice/invoiceSlice";
import { formatCurrency } from "../utils/formatCurrency";

export default function addInvoiceForm() {
  const [addInvoice, { isLoading }] = useAddInvoiceMutation();
  const [modalVisible, setModalVisible] = useState(false);
  const [clientName, setClientName] = useState("");
  const [items, setItems] = useState<any[]>([]);
  const [discount, setDiscount] = useState("");
  const [note, setNote] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [descriptionError, setDescriptionError] = useState("");
  const [priceError, setPriceError] = useState("");
  const [quantityError, setQuantityError] = useState("");

  const computedAmount = Number(price || 0) * Number(quantity || 0);

  const disableButton = items.length === 0 || !clientName;

  const handleCreateInvoice = async () => {
    if (items.length === 0 || !clientName) {
      return;
    }

    try {
      await addInvoice({
        clientName,
        createdAt: new Date().toISOString(),
        items,
        discount,
        note,
        totalAmount,
        finalTotal,
        discountValue,
      });
      router.push("./invoice");
    } catch (err) {
      console.log("error creating invoice", err);
    }
  };

  const AddItem = () => {
    let valid = true;

    if (!description || description.trim() === "") {
      valid = false;
      setDescriptionError(
        "Description is required e.g Shirt and Trousers, corset, Agbada e.t.c",
      );
    }

    if (!price || price.trim() === "") {
      valid = false;
      setPriceError("Price is required");
    }

    if (!quantity || quantity.trim() === "") {
      valid = false;
      setQuantityError("quantity of cloth is required e.g 1,2");
    }

    if (valid) {
      const newItem = {
        id: nanoid(),
        description,
        price,
        quantity,
        amount: computedAmount,
      };

      setItems([...items, newItem]);

      setDescription("");
      setPrice("");
      setQuantity("");
      setModalVisible(false);
    }
  };

  const deleteItem = (id: string) => () => {
    const filteredItems = items.filter((item) => item.id !== id);
    setItems(filteredItems);
  };

  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);

  const finalTotal = totalAmount - (totalAmount * Number(discount || 0)) / 100;

  const discountValue = (totalAmount * Number(discount || 0)) / 100;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}> Create Invoice</Text>

      <Text> Client Name </Text>
      <TextInput
        placeholder="Enter Client Name"
        style={styles.input}
        value={clientName}
        onChangeText={setClientName}
      />

      {/* Add Item Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={20} color="#417BEB" />
        <Text style={styles.addText}>Add Item</Text>
      </TouchableOpacity>

      {/* Items List below here */}

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{item.description}</Text>

              <View style={styles.row}>
                <Text style={styles.itemText}>
                  {formatCurrency(item.price)}
                </Text>
                <Text style={styles.itemText}>Qty: {item.quantity}</Text>
                <Text style={styles.itemText}>
                  {formatCurrency(item.amount)}
                </Text>
              </View>
            </View>

            <TouchableOpacity onPress={deleteItem(item.id)}>
              <Ionicons name="trash" size={20} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Note */}
      <Text style={styles.label}>Note</Text>

      <TextInput
        placeholder="Enter note"
        style={[styles.input, { height: 80 }]}
        multiline
        value={note}
        onChangeText={setNote}
      />

      {/* Discount */}
      <Text style={styles.label}>Discount (%)</Text>
      <TextInput
        placeholder="Enter discount"
        style={styles.input}
        keyboardType="numeric"
        value={discount}
        onChangeText={setDiscount}
      />

      <View style={styles.totalBox}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalAmount}>{formatCurrency(finalTotal)}</Text>
      </View>

      {/* Save Button */}
      <TouchableOpacity
        style={[styles.saveButton, disableButton && styles.disabledButton]}
        onPress={handleCreateInvoice}
        disabled={disableButton}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text
            style={[
              styles.saveText,
              disableButton && styles.disabledButtonText,
            ]}
          >
            {" "}
            save / create Invoice
          </Text>
        )}
      </TouchableOpacity>

      <AddItemForm
        description={description}
        setDescription={setDescription}
        price={price}
        setPrice={setPrice}
        quantity={quantity}
        setQuantity={setQuantity}
        visible={modalVisible}
        closeModal={() => setModalVisible(false)}
        descriptionError={descriptionError}
        priceError={priceError}
        quantityError={quantityError}
        computedAmount={computedAmount}
        AddItem={AddItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F5F6FA",
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#417BEB",
  },
  label: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addButton: {
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#417BEB",
    borderStyle: "dashed",
    borderRadius: 10,
    padding: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  addText: {
    marginLeft: 5,
    color: "#417BEB",
    fontWeight: "600",
  },
  totalText: {
    fontWeight: "bold",
  },

  totalAmount: {
    fontWeight: "bold",
    color: "#417BEB",
  },

  saveButton: {
    backgroundColor: "#417BEB",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  disabledButton: {
    backgroundColor: "#A0A0A0",
  },
  saveText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  disabledButtonText: {
    color: "#E0E0E0",
  },
  itemCard: {
    backgroundColor: "#fff",
    marginTop: 10,
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemTitle: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  itemText: {
    fontSize: 12,
    color: "#555",
  },
  totalBox: {
    backgroundColor: "#F1F4FF",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
