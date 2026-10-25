import {
  AntDesign,
  Feather,
  FontAwesome5,
  MaterialIcons,
} from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function BottomNav() {
  const handleAlert = () => {
    Alert.alert("Size Chart is not available yet");
  };

  const navigateToCatalogue = () => {
    router.push("./catalogue");
  };
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity style={styles.navItem} onPress={handleAlert}>
        <MaterialIcons name="grid-on" size={24} color="gray" />
        <Text style={styles.navText}>Size Chart</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("./invoice")}
      >
        <AntDesign name={"filetext1" as any} size={24} color="gray" />
        <Text style={styles.navText}>Create Invoice</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <FontAwesome5 name="chart-bar" size={24} color="gray" />
        <Text style={styles.navText}>Earnings</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={navigateToCatalogue}>
        <Feather name="shopping-bag" size={24} color="gray" />
        <Text style={styles.navText}>My store</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  bottomNav: {
    width: "100%",
    position: "absolute",
    right: 0,
    left: 0,
    bottom: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 120,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#ddd",
    paddingBottom: 50,
    zIndex: 100,
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    color: "gray",
    marginTop: 3,
  },
});
