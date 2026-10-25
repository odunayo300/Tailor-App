import { Feather, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";
import BottomNav from "../component/BottomNav";
import Header from "../component/Header";

function home() {
  const dispatch = useDispatch();
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [selectedClient, setSelectedClient] = useState<any | null>(null);
  const [searchText, setSearchText] = useState("");

  const onPressDelete = (item: any) => {
    setSelectedClient(item);
    setConfirmModalVisible(true);
  };

  // rendering clientInfo array, same as mapping thorugh it.
  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/clientInfo/${item.id}` as unknown as any)}
      activeOpacity={0.8}
    >
      {/* Client Info */}
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.clientName}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>

      {/* Call button (green) */}
      {item.phoneNumber ? (
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => {
            const phoneNumber = item.phoneNumber;
            const url = `tel:${phoneNumber}`;
            router.push(url as unknown as any);
          }}
        >
          <Ionicons name="call" size={22} color="green" />
        </TouchableOpacity>
      ) : null}

      {/* Delete button (red) */}
      <TouchableOpacity
        style={styles.iconButton}
        onPress={() => onPressDelete(item)}
      >
        <Ionicons name="trash" size={22} color="red" />
      </TouchableOpacity>

      {/* Edit button (gray) */}
      <TouchableOpacity
        style={styles.iconButton}
        onPress={() => router.push(`/editClient/${item.id}` as unknown as any)}
      >
        <Ionicons name="create" size={22} color="#444" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
  return (
    <View style={styles.container}>
      <Header />
      {/* the search customer input */}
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
          placeholderTextColor="gray"
          value={searchText}
          onChangeText={(text) => setSearchText(text)}
        />
      </View>

      {/* Add measurement button navigation */}
      <TouchableOpacity
        onPress={() => router.push("../addMeasurement")}
        style={styles.addButton}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>

      <BottomNav />

      {/* Confirmation modal */}
      {/* <Modal
        visible={confirmModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirm delete</Text>
            <Text style={styles.modalMessage}>
              Are you sure delete {selectedClient?.clientName} measurement?
            </Text>

            <View style={styles.modalButtons}>
              <Pressable style={styles.modalButtonLeft}>
                <Text style={styles.modalButtonTextLeft}>Yes, delete</Text>
              </Pressable>

              <Pressable
                style={styles.modalButtonRight}
                onPress={() => setConfirmModalVisible(false)}
              >
                <Text style={styles.modalButtonTextRight}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal> */}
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
  measurementButton: {
    position: "absolute",
    bottom: 120, // Place it above the BottomNav (adjust as needed)
    right: 20, // Add this line to move it away from the left edge
    backgroundColor: "#417BEB",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 30,
    elevation: 5,
  },
  measureText: {
    color: "white",
    marginLeft: 8,
    fontWeight: "600",
    fontSize: 15,
  },
  /* modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "86%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 18,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 15,
    color: "#333",
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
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
  modalButtonLeft: {
    flex: 1,
    marginRight: 8,
    backgroundColor: "#fff", // yes/delete button white bg
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E6E9EE",
    alignItems: "center",
  },
  modalButtonRight: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: "#417BEB", // cancel button blue bg
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  modalButtonTextLeft: {
    color: "#111",
    fontWeight: "600",
  },
  modalButtonTextRight: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default home;
