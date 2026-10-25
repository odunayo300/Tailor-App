import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAddCatalogueMutation } from "../Features/catalogue/catalogueSlice";
import { formatCurrency } from "../utils/formatCurrency";
import PickImageModal from "./PickImageModal";

export default function AddCatalogueForm({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [imageModalVisible, setImageModalVisible] = useState(false);

  const [addCatalogue, { isLoading, isError, error }] =
    useAddCatalogueMutation();

  // request permission helper
  const requestPermission = async (type: "camera" | "mediaLibrary") => {
    try {
      if (type === "mediaLibrary") {
        const { status } =
          await ImagePicker.requestMediaLibraryPermissionsAsync();
        return status === "granted";
      }
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      return status === "granted";
    } catch (err) {
      console.warn("permission error", err);
      return false;
    }
  };

  const handlePickImage = async () => {
    const ok = await requestPermission("mediaLibrary");
    if (!ok) return; // optionally show message
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleTakePhoto = async () => {
    const ok = await requestPermission("camera");
    if (!ok) return;
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const canSave = image !== null;

  const handleSubmit = async () => {
    let finalPrice = "";

    if (price.trim() !== "") {
      finalPrice = formatCurrency(parseFloat(price));
    } else {
      finalPrice = "";
    }

    try {
      if (canSave) {
        await addCatalogue({
          name,
          image,
          price: finalPrice,
        }).unwrap();
        onClose();
        setName("");
        setPrice("");
        setImage(null);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Add to Catalogue</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Image Upload */}
          <TouchableOpacity
            style={styles.imageBox}
            onPress={() => setImageModalVisible(true)}
          >
            {image ? (
              <Image source={{ uri: image }} style={styles.image} />
            ) : (
              <>
                <Ionicons name="image-outline" size={40} color="#bbb" />
                <Text style={styles.uploadText}>Upload Image</Text>
              </>
            )}
          </TouchableOpacity>

          {/* image error message */}
          {image === null && (
            <Text style={styles.errorText}>Please upload an image</Text>
          )}

          {/* Product Name */}
          <TextInput
            placeholder="Product name (optional)"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          {/* Price Row */}
          <View style={styles.priceRow}>
            <TextInput
              placeholder="Price (optional)"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={price}
              onChangeText={setPrice}
              style={[styles.input, { flex: 1 }]}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Add to Catalogue</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Image Picker Modal */}

      <PickImageModal
        visible={imageModalVisible}
        onClose={() => setImageModalVisible(false)}
        handlePickImage={handlePickImage}
        handleTakePhoto={handleTakePhoto}
      />
    </Modal>
  );
}
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },

  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  imageBox: {
    height: 130,
    backgroundColor: "#f3f3f3",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#eee",
    borderStyle: "dashed",
  },

  uploadText: {
    color: "#aaa",
    marginTop: 5,
  },

  image: {
    width: "100%",
    height: "100%",
    borderRadius: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  button: {
    backgroundColor: "#2f5bea",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  errorText: {
    color: "#FF0000",
  },
});
