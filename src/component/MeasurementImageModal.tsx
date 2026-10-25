import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MeasurementImageModal({
  visible,
  onClose,
  handlePickImage,
  handleTakePhoto,
}: {
  visible: boolean;
  onClose: () => void;
  handlePickImage: () => void;
  handleTakePhoto: () => void;
}) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <Text style={styles.title}>Select Image</Text>

          <TouchableOpacity onPress={handleTakePhoto}>
            <Text style={styles.option}>Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handlePickImage}>
            <Text style={styles.option}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  //   container: { flex: 1, justifyContent: "center", alignItems: "center" },

  button: {
    backgroundColor: "black",
    color: "white",
    padding: 10,
    borderRadius: 5,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: 250,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },

  option: {
    fontSize: 16,
    paddingVertical: 10,
  },

  cancel: {
    marginTop: 10,
    color: "red",
  },
});
