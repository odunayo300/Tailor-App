import Header from "@/src/component/Header"
import { useLocalSearchParams } from "expo-router"
import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context"
import { useSelector } from "react-redux"
import { selectClientById } from "../../Features/client/clientSlice"

const { width:SCREEN_WIDTH } = Dimensions.get("window");


export default function clientInfo() {
  const {id} = useLocalSearchParams()
  
  const clientInfo = useSelector((state) => selectClientById(state, id as string))
  
  const formatLabel = (key?: string) => {
    if (!key) return '';
    // replace underscores, split camelCase, capitalize words
    const spaced = key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
    return spaced
      .split(' ')
      .map((w) => w ? w[0].toUpperCase() + w.slice(1) : '')
      .join(' ')
      .trim();
  };

  const renderRows = (measurements: Record<string, any> | undefined) => {
    if (!measurements) return null;
    return Object.entries(measurements)
      .filter(([_, v]) => v !== undefined && v !== null && String(v).trim() !== '')
      .map(([k, v]) => (
        <View key={k} style={styles.tableRow}>
          <Text style={styles.tableCellLeft}>{formatLabel(k)}</Text>
          <Text style={styles.tableCellRight}>{String(v)}</Text>
        </View>
      ));
  };
  return (
    <SafeAreaView style={styles.safe}>
      <Header/>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.title}>MEASUREMENTS DATA</Text>

          {/* PROFILE SECTION */}
          <View style={styles.topRow}>
            {clientInfo.image ? (
              <Image source={{ uri: clientInfo.image }} style={styles.avatar} />
            ) : (
              <Image source={{ uri: 'https://example.com/defaultAvatar.png' }} style={styles.avatar} />
            )}

            <View style={styles.clientInfo}>
              <Text style={styles.clientName}>{clientInfo.clientName}</Text>
              {clientInfo.phoneNumber ? (
                <Text style={styles.clientPhone}>{clientInfo.phoneNumber}</Text>
              ) : <Text style = {{color:"red"}}>Phone number not provided for this client</Text>}

              <Text style={styles.genderLabel}>Gender</Text>
              <Text style={styles.genderValue}>{clientInfo.gender}</Text>
            </View>
          </View>

         {/* MEASUREMENT TABLE */}

          <View style={styles.measurementsBox}>
            <View style={styles.measureHeader}>
              <Text style={styles.measureHeaderText}>MEASUREMENTS</Text>
            </View>
             {/* Women's measurements (if present) */}
            {clientInfo?.womenMeasurement &&
              Object.values(clientInfo.womenMeasurement).some((v: any) => v !== undefined && v !== null && String(v).trim() !== '') && (
              <>
                <View style={styles.table}>
                  {renderRows(clientInfo.womenMeasurement)}
                </View>
              </>
            )}

            {/* Men's measurements (if present) */}
            {clientInfo?.menMeasurement &&
              Object.values(clientInfo.menMeasurement).some((v: any) => v !== undefined && v !== null && String(v).trim() !== '') && (
              <>
                {/* <View style={[styles.measureHeader, { backgroundColor: '#222', marginTop: 12 }]}>
                  <Text style={[styles.measureHeaderText, { fontSize: 14 }]}>ADDITIONAL / MEN'S MEASUREMENTS</Text>
                </View> */}
                <View style={styles.table}>
                  {renderRows(clientInfo.menMeasurement)}
                </View>
              </>
            )}
            {/* ADDITIONAL INFO */}
            <Text style={styles.addInfoTitle}>ADDITIONAL INFORMATION</Text>
            <View style={styles.addInfoBox}>
              <TextInput
                style={styles.addInfoText}
                value={clientInfo.additionalMeasurementInfo}
                editable={false}
                multiline
              />
            </View>
          </View>
        </View> 
      </ScrollView>
    </SafeAreaView>
  )
}
 {/* Responsive UI Sizes */}
const cardMaxWidth = Math.min(500, SCREEN_WIDTH - 24);
const avatarSize = Math.round(Math.min(110, cardMaxWidth * 0.22));

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },
  scrollContainer: {
    paddingVertical: 24,
    alignItems: "center",
    paddingHorizontal: 12,
  },
  card: {
    width: cardMaxWidth,
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 26,
    paddingHorizontal: 22,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      },
      android: {
        elevation: 6,
      },
    }),
  },
   title: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    color: "#222",
    letterSpacing: 1,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    width: avatarSize,
    height: avatarSize,
    borderRadius: avatarSize / 2,
    marginRight: 18,
    backgroundColor: "#eee",
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
    marginBottom: 4,
  },
  clientPhone: {
    fontSize: 15,
    color: "#333",
    marginBottom: 8,
  },
  genderLabel: {
    fontSize: 13,
    color: "#666",
  },
  genderValue: {
    fontSize: 15,
    color: "#111",
    fontWeight: "600",
    marginTop: 2,
  },
   measurementsBox: {
    marginTop: 4,
  },
  measureHeader: {
    backgroundColor: "#417BEB",
    paddingVertical: 12,
    alignItems: "center",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  measureHeaderText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  table: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#E6E9EE",
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: "hidden",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderColor: "#F0F2F4",
    alignItems: 'center',
  },
  tableCellLeft: {
    flex: 1,
    fontSize: 16,
    color: "#222",
  },
  tableCellRight: {
    width: 70,
    textAlign: "right",
    fontSize: 16,
    color: "#111",
    fontWeight: "600",
  },

  addInfoTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 15,
    fontWeight: "700",
    color: "#222",
  },
  addInfoBox: {
    borderWidth: 1,
    borderColor: "#E6E9EE",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#fff",
    minHeight: 90,
  },
  addInfoText: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
  },
})
