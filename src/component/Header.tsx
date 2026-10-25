import {
  DancingScript_700Bold,
  useFonts,
} from "@expo-google-fonts/dancing-script";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useGetProfileQuery } from "../Features/brandProfile/profileSlice";

export default function Header() {
  const { data: profile, isLoading, isError } = useGetProfileQuery();

  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (isLoading || !fontsLoaded) {
    return (
      <ActivityIndicator
        size="large"
        color="#417BEB"
        style={{ flex: 1, justifyContent: "flex-start", alignItems: "center" }}
      />
    );
  }

  if (isError) {
    return (
      <View
        style={{ flex: 1, justifyContent: "flex-start", alignItems: "center" }}
      >
        <Text style={{ fontSize: 10, color: "red" }}>
          Error fetching profile data
        </Text>
      </View>
    );
  }

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.header}>
      <Text style={styles.brandName}>{profile?.brandName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#417BEB",
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
    height: 120,
  },
  brandName: {
    fontSize: 30,
    color: "white",
    fontFamily: "DancingScript_700Bold",
    marginTop: 10,
  },
});
