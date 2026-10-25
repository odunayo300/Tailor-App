import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import * as Contacts from "expo-contacts";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { nanoid } from "nanoid/non-secure";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MeasurementImageModal from "../component/MeasurementImageModal";

// ------------------------------------
// TYPES
// ------------------------------------

type MeasurementField = {
  id: string;
  key: string;
  value: string;
};

type MeasurementSection = {
  id: string;
  title: string;
  fields: MeasurementField[];
};

type MeasurementForm = {
  clientName: string;
  clientPhone: string;
  clientImage: string | null;
  createdAt: string;
  sections: MeasurementSection[];
};

// ------------------------------------
// MAIN COMPONENT
// ------------------------------------

export default function AddMeasurement() {
  const [clientImageModalVisible, setClientImageModalVisible] = useState(false);
  const [contactsModalVisible, setContactsModalVisible] = useState(false);
  const [contacts, setContacts] = useState<Contacts.Contact[]>([]);
  const [contactSearch, setContactSearch] = useState("");
  const [isLoadingContacts, setIsLoadingContacts] = useState(false);
  const [form, setForm] = useState<MeasurementForm>({
    clientName: "",
    clientPhone: "",
    clientImage: null,
    createdAt: new Date().toISOString(),
    sections: [],
  });

  const [isPreparingAudio, setIsPreparingAudio] = useState(false);

  const [recordingUri, setRecordingUri] = useState<string | null>(null);

  const [isRecordingPaused, setIsRecordingPaused] = useState(false);

  // ------------------------------------
  // AUDIO
  // ------------------------------------

  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const recorderState = useAudioRecorderState(recorder);

  const player = useAudioPlayer(recordingUri);

  const playerStatus = useAudioPlayerStatus(player);

  // Configure audio when the screen opens.
  useEffect(() => {
    const configureAudio = async () => {
      try {
        await setAudioModeAsync({
          playsInSilentMode: true,
          allowsRecording: true,
        });
      } catch (error) {
        console.error("Audio setup failed:", error);
      }
    };

    configureAudio();
  }, []);

  // ------------------------------------
  // UPDATE CLIENT DETAILS
  // ------------------------------------

  const updateClient = (
    changes: Partial<Pick<MeasurementForm, "clientName" | "clientPhone">>,
  ) => {
    setForm((previous) => ({
      ...previous,
      ...changes,
    }));
  };

  const openContacts = async () => {
    setContactsModalVisible(true);
    setIsLoadingContacts(true);
    setContactSearch("");

    try {
      const permission = await Contacts.requestPermissionsAsync();

      if (!permission.granted) {
        setContactsModalVisible(false);
        Alert.alert(
          "Permission required",
          "Allow access to your contacts to choose a phone number.",
        );
        return;
      }

      const result = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
        sort: Contacts.SortTypes.FirstName,
      });

      setContacts(
        result.data.filter((contact) =>
          contact.phoneNumbers?.some((phone) => phone.number),
        ),
      );
    } catch {
      setContactsModalVisible(false);
      Alert.alert("Contacts error", "Unable to load your contacts.");
    } finally {
      setIsLoadingContacts(false);
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    const query = contactSearch.trim().toLowerCase();
    if (!query) return true;

    return (
      contact.name?.toLowerCase().includes(query) ||
      contact.phoneNumbers?.some((phone) => phone.number?.includes(query))
    );
  });

  const selectContactPhone = (phoneNumber: string) => {
    updateClient({ clientPhone: phoneNumber });
    setContactsModalVisible(false);
  };

  // ------------------------------------
  // SELECT CLIENT IMAGE
  // ------------------------------------

  const handlePickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Allow access to your gallery to select a client image.",
        );

        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) return;

      const imageUri = result.assets[0]?.uri;

      if (!imageUri) return;

      setForm((previous) => ({
        ...previous,
        clientImage: imageUri,
      }));
    } catch {
      Alert.alert("Image error", "Unable to select the image.");
    }

    setClientImageModalVisible(false);
  };

  const handleTakePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Allow camera access to take a client photo.",
        );

        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) return;

      const imageUri = result.assets[0]?.uri;

      if (!imageUri) return;

      setForm((previous) => ({
        ...previous,
        clientImage: imageUri,
      }));
    } catch {
      Alert.alert("Image error", "Unable to take the photo.");
    }

    setClientImageModalVisible(false);
  };

  // ------------------------------------
  // ADD SECTION
  // ------------------------------------

  const addSection = () => {
    const newSection: MeasurementSection = {
      id: nanoid(),
      title: "",
      fields: [
        {
          id: nanoid(),
          key: "",
          value: "",
        },
      ],
    };

    setForm((previous) => ({
      ...previous,
      sections: [...previous.sections, newSection],
    }));
  };

  // ------------------------------------
  // UPDATE SECTION TITLE
  // ------------------------------------

  const updateSectionTitle = (sectionId: string, title: string) => {
    setForm((previous) => ({
      ...previous,

      sections: previous.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              title,
            }
          : section,
      ),
    }));
  };

  // ------------------------------------
  // DELETE SECTION
  // ------------------------------------

  const deleteSection = (sectionId: string) => {
    Alert.alert(
      "Delete section",
      "This will delete the section and all its measurements.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",

          onPress: () => {
            setForm((previous) => ({
              ...previous,

              sections: previous.sections.filter(
                (section) => section.id !== sectionId,
              ),
            }));
          },
        },
      ],
    );
  };

  // ------------------------------------
  // ADD FIELD
  // ------------------------------------

  const addField = (sectionId: string) => {
    const newField: MeasurementField = {
      id: nanoid(),
      key: "",
      value: "",
    };

    setForm((previous) => ({
      ...previous,

      sections: previous.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,

              fields: [...section.fields, newField],
            }
          : section,
      ),
    }));
  };

  // ------------------------------------
  // UPDATE FIELD
  // ------------------------------------

  const updateField = (
    sectionId: string,
    fieldId: string,
    changes: Partial<Pick<MeasurementField, "key" | "value">>,
  ) => {
    setForm((previous) => ({
      ...previous,

      sections: previous.sections.map((section) => {
        if (section.id !== sectionId) {
          return section;
        }

        return {
          ...section,

          fields: section.fields.map((field) =>
            field.id === fieldId
              ? {
                  ...field,
                  ...changes,
                }
              : field,
          ),
        };
      }),
    }));
  };

  // ------------------------------------
  // DELETE FIELD
  // ------------------------------------

  const deleteField = (sectionId: string, fieldId: string) => {
    setForm((previous) => ({
      ...previous,

      sections: previous.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,

              fields: section.fields.filter((field) => field.id !== fieldId),
            }
          : section,
      ),
    }));
  };

  // ------------------------------------
  // START RECORDING
  // ------------------------------------

  const startRecording = async () => {
    try {
      setIsPreparingAudio(true);

      const permission = await AudioModule.requestRecordingPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Microphone permission",
          "Allow microphone access to record measurement instructions.",
        );

        return;
      }

      await setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });

      await recorder.prepareToRecordAsync();

      recorder.record();

      setIsRecordingPaused(false);
      setRecordingUri(null);
    } catch (error) {
      console.error("Recording failed:", error);

      Alert.alert("Recording error", "Unable to start recording.");
    } finally {
      setIsPreparingAudio(false);
    }
  };

  // ------------------------------------
  // PAUSE RECORDING
  // ------------------------------------

  const pauseRecording = async () => {
    try {
      await recorder.pause();
      setIsRecordingPaused(true);
    } catch (error) {
      console.error("Unable to pause recording:", error);
    }
  };

  // ------------------------------------
  // RESUME RECORDING
  // ------------------------------------

  const resumeRecording = () => {
    try {
      recorder.record();
      setIsRecordingPaused(false);
    } catch (error) {
      console.error("Unable to resume recording:", error);
      Alert.alert("Recording error", "Unable to resume recording.");
    }
  };

  // ------------------------------------
  // STOP RECORDING AND KEEP ITS LOCAL URI
  // ------------------------------------

  const stopRecording = async () => {
    try {
      await recorder.stop();
      setRecordingUri(recorder.uri ?? null);
      setIsRecordingPaused(false);
      await setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: false,
      });
    } catch (error) {
      console.error("Unable to stop recording:", error);
      Alert.alert("Recording error", "Unable to save the recording.");
    }
  };

  // ------------------------------------
  // PLAY THE SAVED RECORDING
  // ------------------------------------

  const playRecording = () => {
    if (!recordingUri) return;

    try {
      player.play();
    } catch (error) {
      console.error("Unable to play recording:", error);
      Alert.alert("Playback error", "Unable to play the recording.");
    }
  };

  // ------------------------------------
  // SAVE MEASUREMENT
  // ------------------------------------

  const saveMeasurement = async () => {
    const clientName = form.clientName.trim();

    if (!clientName) {
      Alert.alert(
        "Client name required",
        "Enter the client's name to continue.",
      );
      return;
    }

    if (recorderState.isRecording || isRecordingPaused) {
      Alert.alert(
        "Recording in progress",
        "Stop the audio recording before saving the measurement.",
      );
      return;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace("/home")}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Return to home"
          >
            <Ionicons name="arrow-back" size={22} color="#172033" />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>New Measurement</Text>

            <Text style={styles.headerSubtitle}>
              Record your client's measurements
            </Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* CLIENT DETAILS */}

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Client Information</Text>

            {/* CLIENT NAME */}

            <Text style={styles.label}>Client Name</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter client's full name"
              placeholderTextColor="#9CA3AF"
              value={form.clientName}
              onChangeText={(clientName) => updateClient({ clientName })}
            />

            {/* CLIENT IMAGE */}

            <Text style={styles.label}>Client Image</Text>

            <TouchableOpacity
              style={styles.imageRow}
              onPress={() => setClientImageModalVisible(true)}
            >
              {form.clientImage ? (
                <Image
                  source={{ uri: form.clientImage }}
                  style={styles.clientImage}
                />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Ionicons name="image-outline" size={30} color="#417BEB" />
                </View>
              )}
            </TouchableOpacity>

            {/* CLIENT PHONE */}

            <Text style={styles.label}>Phone Number</Text>

            <View style={styles.phoneInputRow}>
              <TextInput
                style={styles.phoneInput}
                placeholder="e.g. 08012345678"
                placeholderTextColor="#9CA3AF"
                value={form.clientPhone}
                onChangeText={(clientPhone) => updateClient({ clientPhone })}
                keyboardType="phone-pad"
              />
              <TouchableOpacity
                style={styles.contactsButton}
                onPress={openContacts}
                accessibilityRole="button"
                accessibilityLabel="Choose a phone number from contacts"
              >
                <Ionicons name="person-add-outline" size={20} color="#417BEB" />
              </TouchableOpacity>
            </View>

            {/* CREATED AT */}

            <Text style={styles.label}>Created At</Text>

            <View style={styles.dateContainer}>
              <Ionicons name="calendar-outline" size={20} color="#417BEB" />

              <Text style={styles.dateText}>
                {format(new Date(form.createdAt), "dd MMMM yyyy")}
              </Text>
            </View>
          </View>

          {/* MEASUREMENTS HEADER */}

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.headingTitle}>Measurements</Text>

              <Text style={styles.headingSubtitle}>
                Organise measurements by clothing type.
              </Text>
            </View>

            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{form.sections.length}</Text>
            </View>
          </View>

          {/* DYNAMIC SECTIONS */}

          {form.sections.map((section, index) => (
            <View key={section.id} style={styles.sectionCard}>
              {/* SECTION TITLE */}

              <View style={styles.sectionHeader}>
                <View style={styles.sectionNumber}>
                  <Text style={styles.sectionNumberText}>{index + 1}</Text>
                </View>

                <TextInput
                  style={styles.sectionTitleInput}
                  placeholder="e.g. Top, Trouser, Shirt"
                  placeholderTextColor="#9CA3AF"
                  value={section.title}
                  onChangeText={(title) =>
                    updateSectionTitle(section.id, title)
                  }
                />

                <Pressable
                  style={styles.deleteSectionButton}
                  onPress={() => deleteSection(section.id)}
                >
                  <Text style={styles.deleteSectionText}>×</Text>
                </Pressable>
              </View>

              <View style={styles.divider} />

              {/* FIELD HEADINGS */}

              <View style={styles.fieldHeadingRow}>
                <Text style={styles.fieldHeading}>Field</Text>

                <Text style={styles.fieldHeading}>Value</Text>

                <View style={styles.removeSpace} />
              </View>

              {/* DYNAMIC FIELDS */}

              {section.fields.map((field) => (
                <View key={field.id} style={styles.fieldRow}>
                  {/* FIELD KEY */}

                  <TextInput
                    style={styles.fieldInput}
                    placeholder="e.g. length"
                    placeholderTextColor="#9CA3AF"
                    value={field.key}
                    onChangeText={(key) =>
                      updateField(section.id, field.id, { key })
                    }
                  />

                  {/* FIELD VALUE */}

                  <TextInput
                    style={styles.fieldInput}
                    placeholder="Value"
                    placeholderTextColor="#9CA3AF"
                    value={field.value}
                    onChangeText={(value) =>
                      updateField(section.id, field.id, { value })
                    }
                    keyboardType="decimal-pad"
                  />

                  {/* DELETE FIELD */}

                  <Pressable
                    style={styles.deleteFieldButton}
                    onPress={() => deleteField(section.id, field.id)}
                  >
                    <Text style={styles.deleteFieldText}>−</Text>
                  </Pressable>
                </View>
              ))}

              {/* ADD FIELD */}

              <Pressable
                style={styles.addFieldButton}
                onPress={() => addField(section.id)}
              >
                <Text style={styles.addFieldText}>+ Add Field</Text>
              </Pressable>
            </View>
          ))}

          {/* ADD SECTION */}

          <Pressable style={styles.addSectionButton} onPress={addSection}>
            <View style={styles.addSectionIcon}>
              <Text style={styles.addSectionPlus}>+</Text>
            </View>

            <View style={styles.addSectionContent}>
              <Text style={styles.addSectionTitle}>Add Section</Text>

              <Text style={styles.addSectionSubtitle}>
                Create another clothing measurement group
              </Text>
            </View>
          </Pressable>

          {/* AUDIO RECORDING */}

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Audio Recording</Text>

            <Text style={styles.audioDescription}>
              Record special instructions or notes about this client's
              measurements.
            </Text>

            <View style={styles.audioStatus}>
              <View
                style={[
                  styles.recordingDot,
                  recorderState.isRecording && styles.recordingDotActive,
                ]}
              />

              <Text style={styles.audioStatusText}>
                {recorderState.isRecording
                  ? "Recording in progress"
                  : isRecordingPaused
                    ? "Recording paused"
                    : recordingUri
                      ? "Recording ready"
                      : "No recording yet"}
              </Text>
            </View>

            {recorderState.isRecording || isRecordingPaused ? (
              <View style={styles.audioButtons}>
                {recorderState.isRecording ? (
                  <Pressable
                    style={styles.secondaryButton}
                    onPress={pauseRecording}
                  >
                    <Text style={styles.secondaryButtonText}>Pause</Text>
                  </Pressable>
                ) : (
                  <Pressable
                    style={styles.secondaryButton}
                    onPress={resumeRecording}
                  >
                    <Text style={styles.secondaryButtonText}>Resume</Text>
                  </Pressable>
                )}

                <Pressable style={styles.stopButton} onPress={stopRecording}>
                  <Text style={styles.stopButtonText}>Stop</Text>
                </Pressable>
              </View>
            ) : (
              <Pressable
                style={styles.recordButton}
                onPress={startRecording}
                disabled={isPreparingAudio}
              >
                {isPreparingAudio ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.recordButtonText}>
                    {recordingUri ? "Record Again" : "● Start Recording"}
                  </Text>
                )}
              </Pressable>
            )}

            {recordingUri &&
              !recorderState.isRecording &&
              !isRecordingPaused && (
                <Pressable
                  style={styles.playButton}
                  onPress={() => {
                    if (playerStatus.playing) {
                      player.pause();
                    } else {
                      playRecording();
                    }
                  }}
                >
                  <Text style={styles.playButtonText}>
                    {playerStatus.playing
                      ? "Pause Playback"
                      : "▶ Play Recording"}
                  </Text>
                </Pressable>
              )}
          </View>

          {/* SAVE */}

          <Pressable style={styles.saveButton} onPress={saveMeasurement}>
            <Text style={styles.saveButtonText}>Save Measurement</Text>
          </Pressable>

          <View style={styles.bottomSpace} />
        </ScrollView>
      </View>

      {/* IMAGE MODAL */}
      <MeasurementImageModal
        visible={clientImageModalVisible}
        onClose={() => setClientImageModalVisible(false)}
        handlePickImage={handlePickImage}
        handleTakePhoto={handleTakePhoto}
      />

      <Modal
        visible={contactsModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setContactsModalVisible(false)}
      >
        <View style={styles.contactsOverlay}>
          <View style={styles.contactsSheet}>
            <View style={styles.contactsHeader}>
              <Text style={styles.contactsTitle}>Choose a contact</Text>
              <TouchableOpacity
                onPress={() => setContactsModalVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Close contacts"
              >
                <Ionicons name="close" size={24} color="#46516A" />
              </TouchableOpacity>
            </View>

            <View style={styles.contactSearchRow}>
              <Ionicons name="search-outline" size={19} color="#8490A5" />
              <TextInput
                style={styles.contactSearchInput}
                placeholder="Search name or number"
                placeholderTextColor="#9CA3AF"
                value={contactSearch}
                onChangeText={setContactSearch}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {isLoadingContacts ? (
              <ActivityIndicator
                size="large"
                color="#417BEB"
                style={styles.contactsLoading}
              />
            ) : (
              <FlatList
                data={filteredContacts}
                keyExtractor={(contact, index) =>
                  `${contact.name ?? "contact"}-${index}`
                }
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={
                  <Text style={styles.emptyContactsText}>
                    {contacts.length
                      ? "No contacts match your search."
                      : "No contacts with phone numbers were found."}
                  </Text>
                }
                renderItem={({ item }) => (
                  <View style={styles.contactItem}>
                    <View style={styles.contactIdentity}>
                      <View style={styles.contactAvatar}>
                        <Ionicons
                          name="person-outline"
                          size={18}
                          color="#417BEB"
                        />
                      </View>
                      <Text style={styles.contactName} numberOfLines={1}>
                        {item.name || "Unnamed contact"}
                      </Text>
                    </View>
                    {item.phoneNumbers?.map((phone, index) =>
                      phone.number ? (
                        <TouchableOpacity
                          key={`${item.name ?? "contact"}-${index}`}
                          style={styles.contactPhoneOption}
                          onPress={() => selectContactPhone(phone.number!)}
                        >
                          <Text style={styles.contactPhoneText}>
                            {phone.number}
                          </Text>
                          {phone.label ? (
                            <Text style={styles.contactPhoneLabel}>
                              {phone.label}
                            </Text>
                          ) : null}
                        </TouchableOpacity>
                      ) : null,
                    )}
                  </View>
                )}
              />
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ------------------------------------
// STYLES
// ------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  screen: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E9EDF5",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#F1F4F9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  headerText: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: "#172033",
  },

  headerSubtitle: {
    fontSize: 13,
    color: "#7A8497",
    marginTop: 5,
  },

  content: {
    padding: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#EDF0F6",
    shadowColor: "#172033",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#172033",
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#46516A",
    marginBottom: 8,
  },

  input: {
    height: 49,
    borderWidth: 1,
    borderColor: "#E0E5EF",
    borderRadius: 11,
    paddingHorizontal: 13,
    fontSize: 14,
    color: "#172033",
    backgroundColor: "#FFFFFF",
    marginBottom: 19,
  },

  phoneInputRow: {
    flexDirection: "row",
    alignItems: "center",
    height: 49,
    borderWidth: 1,
    borderColor: "#E0E5EF",
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    marginBottom: 19,
  },

  phoneInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 13,
    fontSize: 14,
    color: "#172033",
  },

  contactsButton: {
    width: 48,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderLeftWidth: 1,
    borderLeftColor: "#E8ECF3",
  },

  contactsOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(18, 27, 46, 0.45)",
  },

  contactsSheet: {
    height: "78%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },

  contactsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  contactsTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#172033",
  },

  contactSearchRow: {
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingHorizontal: 12,
    backgroundColor: "#F5F7FB",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#E8ECF3",
    marginBottom: 12,
  },

  contactSearchInput: {
    flex: 1,
    height: "100%",
    fontSize: 14,
    color: "#172033",
  },

  contactsLoading: {
    flex: 1,
  },

  emptyContactsText: {
    textAlign: "center",
    color: "#7A8497",
    fontSize: 14,
    marginTop: 32,
    lineHeight: 21,
  },

  contactItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF0F5",
  },

  contactIdentity: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  contactAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  contactName: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    color: "#172033",
  },

  contactPhoneOption: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 44,
    paddingRight: 4,
  },

  contactPhoneText: {
    fontSize: 14,
    color: "#417BEB",
  },

  contactPhoneLabel: {
    fontSize: 11,
    color: "#8490A5",
    textTransform: "capitalize",
  },

  imageRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  clientImage: {
    width: 76,
    height: 76,
    borderRadius: 15,
    backgroundColor: "#EDF2FC",
  },

  imagePlaceholder: {
    width: 76,
    height: 76,
    borderRadius: 15,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#DCE7FF",
  },

  imagePlaceholderText: {
    color: "#417BEB",
    fontSize: 16,
    fontWeight: "800",
  },

  imageActions: {
    flex: 1,
    marginLeft: 14,
    alignItems: "flex-start",
  },

  imageHint: {
    fontSize: 12,
    color: "#7A8497",
    marginBottom: 10,
  },

  secondaryButton: {
    backgroundColor: "#EEF4FF",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  secondaryButtonText: {
    color: "#417BEB",
    fontSize: 12,
    fontWeight: "700",
  },

  dateContainer: {
    height: 48,
    backgroundColor: "#F7F9FC",
    borderWidth: 1,
    borderColor: "#E8ECF3",
    borderRadius: 11,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
  },

  dateIcon: {
    fontSize: 11,
    fontWeight: "800",
    color: "#417BEB",
    marginRight: 12,
  },

  dateText: {
    fontSize: 14,
    color: "#46516A",
    fontWeight: "600",
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  headingTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#172033",
  },

  headingSubtitle: {
    fontSize: 12,
    color: "#7A8497",
    marginTop: 5,
  },

  countBadge: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#EAF1FF",
    alignItems: "center",
    justifyContent: "center",
  },

  countBadgeText: {
    color: "#417BEB",
    fontWeight: "800",
    fontSize: 14,
  },

  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 15,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E8EDF7",
    shadowColor: "#172033",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.035,
    shadowRadius: 8,
    elevation: 2,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  sectionNumber: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionNumberText: {
    color: "#417BEB",
    fontSize: 14,
    fontWeight: "800",
  },

  sectionTitleInput: {
    flex: 1,
    height: 43,
    fontSize: 16,
    fontWeight: "700",
    color: "#172033",
    paddingHorizontal: 2,
  },

  deleteSectionButton: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#FFF0F0",
    alignItems: "center",
    justifyContent: "center",
  },

  deleteSectionText: {
    fontSize: 25,
    color: "#E05252",
    lineHeight: 27,
  },

  divider: {
    height: 1,
    backgroundColor: "#EDF0F5",
    marginVertical: 15,
  },

  fieldHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 9,
  },

  fieldHeading: {
    flex: 1,
    fontSize: 11,
    fontWeight: "700",
    color: "#8490A5",
    textTransform: "uppercase",
  },

  removeSpace: {
    width: 32,
  },

  fieldRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  fieldInput: {
    flex: 1,
    minWidth: 0,
    height: 47,
    borderWidth: 1,
    borderColor: "#DFE5EF",
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 13,
    color: "#172033",
    backgroundColor: "#FFFFFF",
  },

  deleteFieldButton: {
    width: 32,
    height: 34,
    borderRadius: 9,
    backgroundColor: "#FFF0F0",
    alignItems: "center",
    justifyContent: "center",
  },

  deleteFieldText: {
    color: "#E05252",
    fontSize: 24,
    lineHeight: 26,
  },

  addFieldButton: {
    height: 43,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D4E1FC",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
    backgroundColor: "#FAFBFF",
  },

  addFieldText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#417BEB",
  },

  addSectionButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#C8D9FC",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  addSectionIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
  },

  addSectionPlus: {
    fontSize: 27,
    color: "#417BEB",
    fontWeight: "400",
  },

  addSectionContent: {
    flex: 1,
    marginLeft: 13,
  },

  addSectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#172033",
  },

  addSectionSubtitle: {
    fontSize: 11,
    color: "#7A8497",
    marginTop: 4,
  },

  audioDescription: {
    fontSize: 13,
    color: "#7A8497",
    lineHeight: 19,
    marginTop: -7,
    marginBottom: 17,
  },

  audioStatus: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  recordingDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#B7C0D0",
    marginRight: 9,
  },

  recordingDotActive: {
    backgroundColor: "#E05252",
  },

  audioStatusText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#46516A",
  },

  audioButtons: {
    flexDirection: "row",
    gap: 10,
  },

  recordButton: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#417BEB",
    alignItems: "center",
    justifyContent: "center",
  },

  recordButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  stopButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#FFF0F0",
    alignItems: "center",
    justifyContent: "center",
  },

  stopButtonText: {
    color: "#D83E3E",
    fontSize: 13,
    fontWeight: "700",
  },

  playButton: {
    height: 44,
    borderRadius: 10,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },

  playButtonText: {
    color: "#417BEB",
    fontSize: 13,
    fontWeight: "700",
  },

  saveButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#417BEB",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#417BEB",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  bottomSpace: {
    height: 35,
  },
});
