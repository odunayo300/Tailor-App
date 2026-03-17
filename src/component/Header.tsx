import {
    DancingScript_700Bold,
    useFonts,
} from "@expo-google-fonts/dancing-script";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { designerData } from "./data";

export default function Header() {
  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });
  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.header}>
      {designerData.map((data) => (
        <Text key={data.id} style={styles.brandName}>
          {data.brandName}
        </Text>
      ))}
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
