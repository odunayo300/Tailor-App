
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

interface Props {
  onPress: () => void;
  loading?: boolean;
  title?: string;
  subtitle?: string;
}

export default function ShareButton({
  onPress,
  loading = false,
  title = "Share Invoice",
  subtitle = "Generate and share as PDF",
}: Props) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.8}
      onPress={onPress}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <>
          <Ionicons name="share-social" size={24} color="#fff" />

          <View style={styles.textContainer}>
            <Text style={styles.title}>{title}</Text>

            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 20,

    backgroundColor: "#1565D8",

    borderRadius: 12,

    paddingVertical: 18,

    paddingHorizontal: 20,

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "center",

    elevation: 4,

    shadowColor: "#000",

    shadowOpacity: 0.2,

    shadowRadius: 5,

    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  textContainer: {
    marginLeft: 15,
  },

  title: {
    color: "#fff",

    fontSize: 18,

    fontWeight: "700",
  },

  subtitle: {
    color: "#E5E7EB",

    fontSize: 13,

    marginTop: 2,
  },
});
