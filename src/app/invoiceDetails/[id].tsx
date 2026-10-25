import { useGetProfileQuery } from "@/src/Features/brandProfile/profileSlice";
import { useGetInvoiceByIdQuery } from "@/src/Features/invoice/invoiceSlice";
import * as Print from "expo-print";
import { useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { captureRef } from "react-native-view-shot";
import BillTo from "../../component/BillTo";
import InvoiceHeader from "../../component/InvoiceHeader";
import InvoiceTable from "../../component/InvoiceTable";
import ShareButton from "../../component/ShareButton";
import Signature from "../../component/Signature";
import TotalSection from "../../component/TotalSection";
import { generateInvoiceHTML } from "../../utils/generateInvoiceHtml";

interface InvoiceItem {
  id: string;
  description: string;
  price: number;
  quantity: number;
  amount: number;
}

export interface invoiceDetails {
  invoiceNumber: string;
  createdAt: string;
  clientName: string;

  items: InvoiceItem[];
  note: string;
  totalAmount: number;
  discount: string;
  discountValue: number;
  finalTotal: number;
}

export interface ProfileItems {
  id: string;
  brandName: string;
  email: string;
  phoneNumber: string;
  address: string;
}

export default function invoiceDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const invoiceId = Array.isArray(id) ? id[0] : id;

  const {
    data: invoiceDetails,
    isLoading: invoiceLoading,
    isError: invoiceError,
    refetch: invoiceRefetch,
    isFetching: invoiceFetching,
  } = useGetInvoiceByIdQuery(invoiceId);

  const {
    data: profile,
    isLoading: profileLoading,
    isError: profileError,
    refetch: profileRefetch,
    isFetching: profileFetching,
  } = useGetProfileQuery();
  const [isSharingPdf, setIsSharingPdf] = useState(false);
  const [isSharingImage, setIsSharingImage] = useState(false);
  const invoiceViewRef = useRef<View | null>(null);

  const invoiceItems = invoiceDetails?.items ?? [];

  const loadingState = invoiceLoading || profileLoading;

  const errorState = invoiceError || profileError;

  const fetchingState = invoiceFetching || profileFetching;

  if (loadingState) {
    return (
      <ActivityIndicator
        size="large"
        color="#1565D8"
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      />
    );
  }

  if (errorState) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 18, color: "#1565D8", fontWeight: "700" }}>
          An error occurred while fetching the invoice details or profile
          information, check your internet connection or click the button below
          to try again.
        </Text>
        <TouchableOpacity
          onPress={() => {
            invoiceRefetch();
            profileRefetch();
          }}
          style={{
            marginTop: 20,
            paddingVertical: 10,
            paddingHorizontal: 20,
            backgroundColor: "#1565D8",
            borderRadius: 5,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16 }}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (fetchingState) {
    return (
      <ActivityIndicator
        size="large"
        color="#1565D8"
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      />
    );
  }

  const shareInvoiceAsPdf = async () => {
    if (!invoiceDetails || !profile) return;

    try {
      setIsSharingPdf(true);

      const html = generateInvoiceHTML(invoiceDetails, profile);
      const { uri } = await Print.printToFileAsync({ html });

      await Sharing.shareAsync(uri, {
        mimeType: "application/pdf",
        dialogTitle: "Share invoice as PDF",
      });
    } catch (error) {
      console.error("Error sharing invoice as PDF:", error);
    } finally {
      setIsSharingPdf(false);
    }
  };

  const shareInvoiceAsImage = async () => {
    if (!invoiceDetails || !profile || !invoiceViewRef.current) return;

    try {
      setIsSharingImage(true);

      const uri = await captureRef(invoiceViewRef.current, {
        format: "png",
        quality: 0.9,
        result: "tmpfile",
      });

      await Sharing.shareAsync(uri, {
        mimeType: "image/png",
        dialogTitle: "Share invoice as image",
      });
    } catch (error) {
      console.error("Error sharing invoice as image:", error);
    } finally {
      setIsSharingImage(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View ref={invoiceViewRef} collapsable={false} style={styles.invoiceCard}>
        <InvoiceHeader invoiceDetails={invoiceDetails} profile={profile} />

        <BillTo invoiceDetails={invoiceDetails} />

        <InvoiceTable items={invoiceItems} />

        <TotalSection invoiceDetails={invoiceDetails} />

        <Signature profile={profile} />
      </View>

      <View style={styles.buttonRow}>
        <ShareButton
          onPress={shareInvoiceAsPdf}
          loading={isSharingPdf}
          title="Share as PDF"
          subtitle="Generate and share as PDF"
        />

        <ShareButton
          onPress={shareInvoiceAsImage}
          loading={isSharingImage}
          title="Share as Image"
          subtitle="Capture and share as image"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,

    backgroundColor: "#fff",

    flexGrow: 1,
  },
  invoiceCard: {
    backgroundColor: "#fff",
  },
  buttonRow: {
    marginTop: 24,
    gap: 12,
  },
});
