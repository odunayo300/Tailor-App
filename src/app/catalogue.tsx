import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { router } from "expo-router";
import * as Sharing from "expo-sharing";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ListRenderItem,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AddCatalogueForm from "../component/AddCatalogueForm";
import BottomNav from "../component/BottomNav";
import Header from "../component/Header";
import {
  useDeleteCatalogueMutation,
  useGetCatalogueDataQuery,
} from "../Features/catalogue/catalogueSlice";

export type catalogueItem = {
  id: string;
  name: string;
  price: string;
  image: string;
};

export default function catalogue() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const [deleteCatalogue, { isLoading: isDeleting }] =
    useDeleteCatalogueMutation();

  const {
    data,
    isLoading: loadingCatalogue,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetCatalogueDataQuery();

  // function to delete catalogue item
  const deleteCatalogueItem = async (id: string) => {
    try {
      await deleteCatalogue({ id }).unwrap();
    } catch (err) {
      console.log(`error deleting item from catalogue${err}`);
    }
  };

  const catalogues = data ?? [];

  // function to share catalogue image using expo-sharing
  const shareCatalogueImage = async (imageUrl: string) => {
    try {
      const isAvailable = await Sharing.isAvailableAsync();

      if (!isAvailable) {
        console.log("Sharing is not available on this device");
        return;
      }

      await Sharing.shareAsync(imageUrl);
    } catch (error) {
      console.log("Error sharing catalogue image:", error);
    }
  };

  // useEffect(() => {
  //   if (isError) {
  //     console.error("Error fetching catalogue data:", error);
  //   }
  // }, [isError, error]);

  const renderItem: ListRenderItem<catalogueItem> = ({ item }) => {
    return (
      <View style={styles.card}>
        <View style={styles.imageContainer}>
          <TouchableOpacity onPress={() => setSelectedImage(item.image)}>
            <Image source={{ uri: item.image }} style={styles.image} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={() => shareCatalogueImage(item.image)}
          >
            <Ionicons name="share-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <Text style={styles.productName}>{item.name}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{item.price}</Text>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteCatalogueItem(item.id)}
          >
            <Ionicons name="trash-outline" size={20} color="#e53935" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Header />
      {/* Arrow back icon */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/home")}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Go back to home"
      >
        <Ionicons name="arrow-back" size={22} color="#111" />

        <Text style={styles.backText}>Home</Text>
      </TouchableOpacity>

      {/* Tittle */}
      <Text style={styles.catalogue}>My Catalogue</Text>

      {loadingCatalogue ? (
        <ActivityIndicator size="large" color="#0A84FF" />
      ) : isError ? (
        <View>
          <Text style={{ textAlign: "center", marginTop: 24, color: "#666" }}>
            Failed to load catalogue. Please try again later.
          </Text>

          <View>
            {isFetching ? (
              <ActivityIndicator size="small" color="#0A84FF" />
            ) : (
              <TouchableOpacity onPress={refetch}>
                <Text>Retry</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ) : catalogues.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 24, color: "#666" }}>
          No items in your catalogue. Tap the + button to add new items.
        </Text>
      ) : (
        <FlatList<catalogueItem>
          data={catalogues}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.flatListContent}
        />
      )}
      {/* deleting overlay  */}
      {isDeleting && (
        <View style={styles.deletingOverlay}>
          <BlurView intensity={90} tint="light" style={styles.blurView} />
          <View style={styles.deletingMessage}>
            <ActivityIndicator size="large" color="#e53935" />
            <Text style={styles.deletingText}>Deleting...</Text>
          </View>
        </View>
      )}

      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={styles.addButton}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
      {/* modal catalogue form */}
      <AddCatalogueForm
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
      <BottomNav />

      <Modal
        visible={selectedImage !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.imageModal}>
          {/* Close button */}
          <TouchableOpacity
            style={styles.closeImageButton}
            onPress={() => setSelectedImage(null)}
          >
            <Ionicons name="close" size={30} color="#fff" />
          </TouchableOpacity>

          {/* Full-screen image */}
          {selectedImage && (
            <Image
              source={{ uri: selectedImage }}
              style={styles.fullScreenImage}
              resizeMode="contain"
            />
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  // titleContainer: {
  //   paddingHorizontal: 20,
  //   marginTop: 10,
  // },
  catalogue: {
    fontSize: 20,
    color: "#555",
  },
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  columnWrapper: {
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },
  flatListContent: {
    paddingBottom: 140, // BottomNav height (120) + extra padding (20)
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 140,
    borderRadius: 12,
    marginBottom: 10,
  },
  shareButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  productName: {
    fontSize: 18,
    fontWeight: "500",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  price: {
    fontSize: 18,
    color: "#2e7d32",
    fontWeight: "600",
  },
  deleteButton: {
    padding: 6,
    borderRadius: 14,
    backgroundColor: "rgba(229, 115, 115, 0.12)",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 12,
    marginLeft: 12,
    alignSelf: "flex-start",
    borderRadius: 8,
    backgroundColor: "transparent",
  },
  backText: {
    marginLeft: 6,
    fontSize: 15,
    color: "#111",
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
  deletingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },
  blurView: {
    ...StyleSheet.absoluteFillObject,
  },
  deletingMessage: {
    width: 220,
    padding: 20,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    alignItems: "center",
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 12,
  },
  deletingText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#e53935",
  },
  imageModal: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.95)",
    justifyContent: "center",
    alignItems: "center",
  },

  fullScreenImage: {
    width: "100%",
    height: "80%",
  },

  closeImageButton: {
    position: "absolute",
    top: 50,
    right: 20,
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
});
