import { format } from "date-fns";

import { StyleSheet, Text, View } from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import type { ProfileItems } from "../app/invoiceDetails/[id]";

interface Props {
  invoiceDetails: any;
  profile?: ProfileItems | null;
}

export default function InvoiceHeader({ invoiceDetails, profile }: Props) {
  const brandName = profile?.brandName ?? "Your Brand";
  const address = profile?.address ?? "";
  const email = profile?.email ?? "";
  const phoneNumber = profile?.phoneNumber ?? "";

  return (
    <View style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        {/* Left */}

        <View style={styles.leftSection}>
          <Text style={styles.companyName}>{brandName}</Text>

          <View style={styles.infoRow}>
            <Ionicons name="location" size={18} color="#1565D8" />

            <Text style={styles.infoText}>{address}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="mail" size={18} color="#1565D8" />

            <Text style={styles.infoText}>{email}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="call" size={18} color="#1565D8" />

            <Text style={styles.infoText}>{phoneNumber}</Text>
          </View>
        </View>

        {/* Right */}

        <View style={styles.rightSection}>
          <Text style={styles.invoiceTitle}>INVOICE</Text>

          <Text style={styles.invoiceNumber}>
            #{invoiceDetails.invoiceNumber}
          </Text>

          <Text style={styles.date}>
            Date: {format(new Date(invoiceDetails.createdAt), "dd/MM/yyyy")}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },

  header: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "flex-start",
  },

  leftSection: {
    flex: 1,
  },

  rightSection: {
    alignItems: "flex-end",
  },

  companyName: {
    fontSize: 12,

    fontWeight: "bold",

    color: "#1565D8",

    marginBottom: 10,
  },

  infoRow: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 5,
  },

  infoText: {
    fontSize: 10,

    color: "#444",

    marginLeft: 10,
  },

  invoiceTitle: {
    fontSize: 15,

    fontWeight: "900",

    color: "#1565D8",

    letterSpacing: 2,
  },

  invoiceNumber: {
    fontSize: 12,

    fontWeight: "700",

    marginTop: 12,
  },

  date: {
    marginTop: 8,

    color: "#555",

    fontSize: 10,
  },
});
