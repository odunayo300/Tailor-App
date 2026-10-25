import { StyleSheet, Text, View } from "react-native";

import type { ProfileItems } from "../app/invoiceDetails/[id]";

interface Props {
  profile?: ProfileItems | null;
}

export default function Signature({ profile }: Props) {
  const brandName = profile?.brandName ?? "Your Brand";

  return (
    <View style={styles.container}>
      <Text style={styles.thankYou}>
        Thank you for choosing <Text style={styles.company}>{brandName}</Text>.
      </Text>

      <Text style={styles.message}>
        We appreciate your patronage and look forward to serving you again.
      </Text>

      <Text style={styles.signature}>{brandName}</Text>

      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,

    alignItems: "center",
  },

  thankYou: {
    fontSize: 18,

    color: "#1565D8",

    fontWeight: "500",

    textAlign: "center",
  },

  company: {
    fontWeight: "800",
  },

  message: {
    marginTop: 8,

    color: "#666",

    fontSize: 10,

    textAlign: "center",

    lineHeight: 22,

    width: "80%",
  },

  signature: {
    fontFamily: "GreatVibes-Regular",
    fontSize: 15,
    color: "#222",
    marginTop: 30,
  },

  line: {
    width: 220,

    height: 1,

    backgroundColor: "#CFCFCF",

    marginTop: 5,
  },
});
