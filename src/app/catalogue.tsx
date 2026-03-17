import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomNav from "../component/BottomNav";
import Header from "../component/Header";

const DATA = [
  {
    id: "1",
    name: "corset",
    price: 67,
    image: require("../assets/Tailor1.png"),
  },
  {
    id: "2",
    name: "senator",
    price: 67,
    image: require("../assets/Tailor1.png"),
  },
  {
    id: "3",
    name: " agbada",
    price: 67,
    image: require("../assets/Tailor1.png"),
  },
  {
    id: "4",
    name: "Trouser",
    price: 67,
    image: require("../assets/Tailor1.png"),
  },
  {
    id: "5",
    name: " palazoo",
    price: 67,
    image: require("../assets/Tailor1.png"),
  },
];

export default function catalogue() {
  const renderItem = ({ item }: any) => {
    return (
      <View style={styles.card}>
        <Image source={item.image} style={styles.image} />

        <Text style={styles.productName}>{item.name}</Text>

        <Text>{item.price}</Text>
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <Header />

      {/* Tittle */}

      <View style={styles.titleContainer}>
        <Text style={styles.storeTitle}>Store</Text>
        <Text style={styles.catalogue}> Catalogue</Text>
      </View>

      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 24, color: "#666" }}>
            Your catalogue is empty
          </Text>
        }
      />
      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  titleContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  storeTitle: {
    fontSize: 26,
    fontWeight: "600",
    marginBottom: 5,
  },
  catalogue: {
    fontSize: 20,
    color: "#555",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 10,
    width: "48%",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 140,
    borderRadius: 12,
    marginBottom: 10,
  },
  productName: {
    fontSize: 18,
    fontWeight: "500",
  },
  price: {
    fontSize: 18,
    color: "#2e7d32",
    marginTop: 4,
    fontWeight: "600",
  },
});
