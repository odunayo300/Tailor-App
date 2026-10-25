import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AddItemForm({
  visible,
  description,
  setDescription,
  price,
  setPrice,
  quantity,
  setQuantity,
  closeModal,
  descriptionError,
  priceError,
  quantityError,
  computedAmount,
  AddItem,
}: {
  visible: boolean;
  description: string;
  setDescription: (text: string) => void;
  price: string;
  setPrice: (text: string) => void;
  quantity: string;
  setQuantity: (text: string) => void;
  closeModal: () => void;
  descriptionError: string;
  priceError: string;
  quantityError: string;
  computedAmount: number;
  AddItem: () => void;
}) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Add Item</Text>
            <TouchableOpacity onPress={closeModal} style={styles.cancelButton}>
              <Text style={styles.cancelText}> X </Text>
            </TouchableOpacity>
          </View>
          {/* Description */}
          <TextInput
            placeholder="Description (e.g Shirt and Trousers)"
            style={styles.input}
            value={description}
            onChangeText={setDescription}
          />

          {descriptionError && (
            <Text style={styles.errorText}>{descriptionError}</Text>
          )}

          {/* Price */}
          <TextInput
            placeholder="Price"
            style={styles.input}
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          {priceError && <Text style={styles.errorText}>{priceError}</Text>}
          {/* Quantity */}
          <TextInput
            placeholder="Quantity"
            style={styles.input}
            keyboardType="numeric"
            value={quantity}
            onChangeText={setQuantity}
          />

          {quantityError && (
            <Text style={styles.errorText}>{quantityError}</Text>
          )}
          {/* ✅ Auto Amount (Below Quantity) */}
          <View style={styles.amountBox}>
            <Text style={styles.amountLabel}>Amount</Text>
            <Text style={styles.amountValue}>
              {`₦${computedAmount.toFixed(2)}`}
            </Text>
          </View>
          {/* Add Button */}
          <TouchableOpacity style={styles.saveButton} onPress={AddItem}>
            <Text style={styles.saveText}>Add Item</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalContent: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 15,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  cancelButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  cancelText: {
    color: "red",
    fontWeight: "600",
  },
  saveButton: {
    backgroundColor: "#417BEB",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  saveText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginTop: 10,
  },
  amountBox: {
    backgroundColor: "#F1F4FF",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  amountLabel: {
    fontWeight: "600",
    color: "#555",
  },

  amountValue: {
    fontWeight: "bold",
    color: "#417BEB",
    fontSize: 16,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 5,
  },
});
