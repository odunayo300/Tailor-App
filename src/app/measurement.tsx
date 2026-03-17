import { Ionicons } from "@expo/vector-icons";
import * as Contacts from 'expo-contacts';
import * as ImagePicker from 'expo-image-picker';
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, FlatList, Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import Header from "../component/Header";
import { AddMeasurement } from "../Features/client/clientSlice";



function measurement() {
  const [image, setImage] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const[errorMessage,setErrorMessage] = useState({
    contactMessageError:'',
    clientNameMessageError:''
  });
  const [gender, setGender] = useState('');
  const [showGenderOption, setShowGenderOption] = useState(false)
  const [contactsModalVisible, setContactsModalVisible] = useState(false);
  const [contactsList, setContactsList] = useState<any[]>([]);
  const [contactsQuery, setContactsQuery] = useState('');
  const [contactsLoading, setContactsLoading] = useState(false);
  const [womenMeasurement, setWomenMeasurement] = useState<Record<string, string>>({
    // basic measurement
    bust: '',
    underBust:'',
    waist : '',
    highWaist: '',
    low_Waist: '',
    hips:'',
    high_Hips:'',
    Shoulder_Width:'',
    bust_Point_To_Bust_Point:'',
    neck_Circumference:'',
    // upper Body
    shoulder_To_Bust:'',
    shoulder_To_Waist:'',
    front_Waist_Lenght:'',
    back_Waist_lenght:'',
    across_Back:'',
    across_chest:'',
    armHole:'',
    upper_Arm:'',
    elbow_circumference:'',
    wrist_circumference:'',
    sleeve_length_full:'',
    short_sleeve_length:'',
    three_quarter_sleeve_length:'',
    shoulder_To_Elbow:'',
    // lowwer body
    waist_To_Hip:'',
    waist_To_Knee:'',
    waist_To_Floor:'',
    inside_Leg_inseam:'',
    outside_leg_outseam:'',
    thigh_Circumference:'',
    knee_circumference:'',
    calf_Circumference:'',
    ankle_Circumference:'',
    // Dress / Gown specific
    shoulder_To_Floor:'',
    bust_To_Waist:'',
    waist_To_Hem:'',
    back_Shoulder_To_Blade:'',
    neck_To_Bust_Point:'',
    neck_To_Waist_Front:'',
    neck_To_Waist_Back:'',
    armHole_Depth:'',
    croth_Depth:'',
    // optional / reference
    height:'',
    back_Width_At_Bust:'',
    waist_To_Ankle:'',
    torso_lenght:'',
    hip_Depth:'',
  });

  const[mensMeasurement,setMensMeasurement] = useState<Record<string, string>>({
    // head/cap &neck/ collar
    head_Circumference:'',
    neck_Circumference:'',
    // upper body
    top_length:'',
    shoulder_Width:'',
    shoulder_slope:'',
    chest_Circumference:'',
    upper_Chest_Circumference:'',
    under_Chest_Circumference:'',
    back_Width:'',
    front_Width:'',
    stomach_Circumference:'',
    waist_Circumference:'',
    hip_seat_Circumference:'',
    torso_Length:'',
    front_torso_Length:'',
    // arm measurements
    sleeve_lenght:'',
    upper_Arm_Circumference:'',
    wrist_Circumference:'',
    armpit_circumference:'',
    armhole_Depth:'',
    // lower body measurements
    trouser_lenght:'',
    thigh_circumference:'',
    knee_Circumference:'',
    calf_circumference:'',
    ankle_Circumference:'',
    inseam:'',
    outseam:'',
    crotch_Depth:'',
    // Agbada measurements
    agbada_Length:'',
    agbada_sleeve_Length:'',
    agbada_Back_Width:'',
  })
   const[additionalMeasurementInfo,setAdditionalMeasurementInfo] = useState('');
   const dispatch = useDispatch();

  // request permission helper
  const requestPermission = async (type: 'camera' | 'mediaLibrary') => {
    try {
      if (type === 'mediaLibrary') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        return status === 'granted';
      }
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      return status === 'granted';
    } catch (err) {
      console.warn('permission error', err);
      return false;
    }
  };

  const handlePickImage = async () => {
    const ok = await requestPermission('mediaLibrary');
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
    const ok = await requestPermission('camera');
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

  const pickPhoneNumber = async () => {
    try {
      setContactsLoading(true);
      const { status } = await Contacts.requestPermissionsAsync();
      if (status !== 'granted') {
        setErrorMessage((prev) => ({ ...prev, contactMessageError: 'Permission to access contacts was denied' }));
        setContactsLoading(false);
        return;
      }

      // get contacts with phone numbers
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      const withPhones = (data || []).filter(c => Array.isArray(c.phoneNumbers) && c.phoneNumbers.length > 0);
      setContactsList(withPhones);
      setContactsModalVisible(true);
    } catch (err) {
      console.warn('pick contact error', err);
    } finally {
      setContactsLoading(false);
    }
  };

 const handleSelectContact = (contact: any) => {
    const phone = Array.isArray(contact.phoneNumbers) && contact.phoneNumbers.length ? contact.phoneNumbers[0].number : '';
    setPhoneNumber(phone);
    setContactsModalVisible(false);
  };


   const handleWomenChange = (key: string, value: string) => {
    setWomenMeasurement((prev) => ({ ...prev, [key]: value }));
   };

  const handleMensChange = (key: string, value: string) => {
    setMensMeasurement((prev) => ({ ...prev, [key]: value }));
  };

  // function to handle measurement save
  const addMeasurement = () => {
      let valid = true;
      if(!clientName){
        setErrorMessage((prev) => ({...prev, clientNameMessageError: 'Client name is required'}));
        valid = false;
      }
      if(!valid) return;
        // proceed to save measurement
        dispatch(AddMeasurement(clientName, phoneNumber, image,gender, womenMeasurement, mensMeasurement,additionalMeasurementInfo));
        Alert.alert("Success", "Measurement saved");
        router.push("/home");
  }
  

   const Row = ({ label, name, value, onChange }: { label: string; name: string; value: string; onChange: (k: string, v: string) => void }) => (
    <View style={styles.row}>
      <View style={styles.labelBox}>
        <Text style={styles.labelText}>{label}</Text>
      </View>
      <TextInput
        style={styles.formInput}
        keyboardType="numeric"
        placeholder="in inches"
        value={value}
        onChangeText={(text) => onChange(name, text)}
        returnKeyType="done"
        blurOnSubmit={false}
      />
    </View>
  );


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 80}
    >
     
  
    <ScrollView
      style={styles.container}
        contentContainerStyle={{ paddingBottom:50 }} // reserve space for keyboard + bottom nav
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
        showsVerticalScrollIndicator={false}
    >
      
     {/* brand header */}
      <Header />

      {/* Arrow back icon */}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push('/home')}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Go back to home"
      >
        <Ionicons name="arrow-back" size={22} color="#111" />
        <Text style={styles.backText}>Home</Text>
      </TouchableOpacity>

      {/* image container */}
      <View style = {styles.imageContainer}>
        <TouchableOpacity>
          {image ? (
            <Image
              source={{uri:image}}
              style = {styles.image}
            />) : (
              <View
                style = {styles.placeholder}
              >
                <Ionicons 
                  name='camera'
                  size={40}
                  color = "#417BEB"
                />
                <Text style = {styles.uploadText}>Add Client Photo</Text>
              </View>
          )}
        </TouchableOpacity>

         {/* quick actions */}
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <TouchableOpacity style={styles.imageAction} onPress={handlePickImage}>
            <Text style={{ color: '#417BEB' }}>Choose</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.imageAction} onPress={handleTakePhoto}>
            <Text style={{ color: '#417BEB' }}>Camera</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/*client contact info */}
      <View style = {styles.clientInfo}>
        {/* client Name */}
        <TextInput
          placeholder="Client Name"
          style = {styles.input}
          value={clientName}
          onChangeText={(text) => {
            setClientName(text); // update controlled value
            // clear error when user types
            if (text) {
              setErrorMessage((prev) => ({ ...prev, clientNameMessageError: '' }));
            } else {
              setErrorMessage((prev) => ({ ...prev, clientNameMessageError: 'client Name can not be blank' }));
            }
          }}
        />

        {/* error message when clientname is empty */}
        {errorMessage.clientNameMessageError && (
          <Text style={{color:'red', marginBottom:10}}>{errorMessage.clientNameMessageError}</Text>
        )}
          {/* client Phone number */}
        <View style = {styles.phoneInputContainer}>
          <TextInput
            placeholder="Enter client Phone number"
            style = {styles.phoneInput}
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
          <TouchableOpacity onPress={pickPhoneNumber} accessibilityLabel="Pick phone number from contacts">
            <Ionicons name="person-circle-outline" 
            size={22} 
            color={"#417BEB"}
            />
          </TouchableOpacity>
        </View>

          {/* error message when contact permission is denied */}
          {errorMessage.contactMessageError && (
            <Text style={{color:'red', marginBottom:10}}>{errorMessage.contactMessageError}</Text>
          )}
        
          {/* client gender */}
        <TouchableOpacity
          style = {styles.dropdown}
          onPress={() =>
            setShowGenderOption(!showGenderOption)
          }
        >
          <Text style = {{color: gender? " #000" : "#aaa"}}>
            {gender || "select Gender"}
          </Text>
          <Ionicons
           name = {showGenderOption? "chevron-up":"chevron-down"}
           size={20}
           color={"#417BEB"}
          />
        </TouchableOpacity>

        {showGenderOption && (
          <View style = {styles.dropdownoptions}>
            {["Male", "Female"].map((option) => (
              <TouchableOpacity
                key={option}
                style ={styles.option}
                onPress={() => {
                  setGender(option)
                  setShowGenderOption(false)
                }}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View> 
        )}
      </View>
        {/* contact modal pop up inorder to pick contact in the phone number input instaed of typing phone number, if designer has client contact already */}
      <Modal visible={contactsModalVisible} animationType="slide" onRequestClose={() => setContactsModalVisible(false)}>
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
          <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 16, fontWeight: '700' }}>Select contact</Text>
              <Pressable onPress={() => setContactsModalVisible(false)}>
                <Text style={{ color: '#417BEB' }}>Close</Text>
              </Pressable>
            </View>
            {/* search */}
            <TextInput
              placeholder="Search contacts"
              value={contactsQuery}
              onChangeText={setContactsQuery}
              style={{ marginTop: 8, padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#eee', backgroundColor: '#fafafa' }}
            />
          </View>
          {contactsLoading ? (
            <View style={{ padding: 20 }}><Text>Loading...</Text></View>
          ) : (
            <FlatList
              data={contactsList.filter(c => {
                if (!contactsQuery) return true;
                const name = (c.name || '').toLowerCase();
                return name.includes(contactsQuery.toLowerCase());
              })}
               keyExtractor={(item) => item.id}
               renderItem={({ item }) => {
                 const phone = Array.isArray(item.phoneNumbers) && item.phoneNumbers.length ? item.phoneNumbers[0].number : '';
                 return (
                   <Pressable onPress={() => handleSelectContact(item)} style={{ padding: 12, borderBottomWidth: 1, borderColor: '#f2f2f2' }}>
                     <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
                     <Text style={{ color: '#6b7280', marginTop: 6 }}>{phone}</Text>
                   </Pressable>
                 );
               }}
             />
          )}
        </View>
      </Modal>

      {gender === 'Female'? (
        <>
          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Basic measurement</Text>
            <View style={styles.sectionBody}>
              <Row label="Bust" name="bust" value={womenMeasurement.bust} onChange={handleWomenChange} />
              <Row label="Under bust" name="underBust" value={womenMeasurement.underBust} onChange={handleWomenChange} />
              <Row label="Waist" name="waist" value={womenMeasurement.waist} onChange={handleWomenChange} />
              <Row label="High waist" name="highWaist" value={womenMeasurement.highWaist} onChange={handleWomenChange} />
              <Row label="Low waist" name="low_Waist" value={womenMeasurement.low_Waist} onChange={handleWomenChange} />
              <Row label="Hips" name="hips" value={womenMeasurement.hips} onChange={handleWomenChange} />
              <Row label="High hips" name="high_Hips" value={womenMeasurement.high_Hips} onChange={handleWomenChange} />
              <Row label="Shoulder width" name="Shoulder_Width" value={womenMeasurement.Shoulder_Width} onChange={handleWomenChange} />
              <Row label="Bust point to bust point" name="bust_Point_To_Bust_Point" value={womenMeasurement.bust_Point_To_Bust_Point} onChange={handleWomenChange} />
              <Row label="Neck circumference" name="neck_Circumference" value={womenMeasurement.neck_Circumference} onChange={handleWomenChange} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Upper body</Text>
            <View style={styles.sectionBody}>
              <Row label="Shoulder to bust" name="shoulder_To_Bust" value={womenMeasurement.shoulder_To_Bust} onChange={handleWomenChange} />
              <Row label="Shoulder to waist" name="shoulder_To_Waist" value={womenMeasurement.shoulder_To_Waist} onChange={handleWomenChange} />
              <Row label="Front waist length" name="front_Waist_Lenght" value={womenMeasurement.front_Waist_Lenght} onChange={handleWomenChange} />
              <Row label="Back waist length" name="back_Waist_lenght" value={womenMeasurement.back_Waist_lenght} onChange={handleWomenChange} />
              <Row label="Across back" name="across_Back" value={womenMeasurement.across_Back} onChange={handleWomenChange} />
              <Row label="Across chest" name="across_chest" value={womenMeasurement.across_chest} onChange={handleWomenChange} />
              <Row label="Arm hole" name="armHole" value={womenMeasurement.armHole} onChange={handleWomenChange} />
              <Row label="Upper arm" name="upper_Arm" value={womenMeasurement.upper_Arm} onChange={handleWomenChange} />
              <Row label="Elbow circumference" name="elbow_circumference" value={womenMeasurement.elbow_circumference} onChange={handleWomenChange} />
              <Row label="Wrist circumference" name="wrist_circumference" value={womenMeasurement.wrist_circumference} onChange={handleWomenChange} />
              <Row label="Full sleeve length" name="sleeve_length_full" value={womenMeasurement.sleeve_length_full} onChange={handleWomenChange} />
              <Row label="Short sleeve length" name="short_sleeve_length" value={womenMeasurement.short_sleeve_length} onChange={handleWomenChange} />
              <Row label="Three quarter sleeve length" name="three_quarter_sleeve_length" value={womenMeasurement.three_quarter_sleeve_length} onChange={handleWomenChange} />
              <Row label="Shoulder to elbow" name="shoulder_To_Elbow" value={womenMeasurement.shoulder_To_Elbow} onChange={handleWomenChange} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Lower body</Text>
            <View style={styles.sectionBody}>
              <Row label="Waist to hip" name="waist_To_Hip" value={womenMeasurement.waist_To_Hip} onChange={handleWomenChange} />
              <Row label="Waist to knee" name="waist_To_Knee" value={womenMeasurement.waist_To_Knee} onChange={handleWomenChange} />
              <Row label="Waist to floor" name="waist_To_Floor" value={womenMeasurement.waist_To_Floor} onChange={handleWomenChange} />
              <Row label="Inside leg (inseam)" name="inside_Leg_inseam" value={womenMeasurement.inside_Leg_inseam} onChange={handleWomenChange} />
              <Row label="Outside leg (outseam)" name="outside_leg_outseam" value={womenMeasurement.outside_leg_outseam} onChange={handleWomenChange} />
              <Row label="Thigh circumference" name="thigh_Circumference" value={womenMeasurement.thigh_Circumference} onChange={handleWomenChange} />
              <Row label="Knee circumference" name="knee_circumference" value={womenMeasurement.knee_circumference} onChange={handleWomenChange} />
              <Row label="Calf circumference" name="calf_Circumference" value={womenMeasurement.calf_Circumference} onChange={handleWomenChange} />
              <Row label="Ankle circumference" name="ankle_Circumference" value={womenMeasurement.ankle_Circumference} onChange={handleWomenChange} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Dress / Gown specific</Text>
            <View style={styles.sectionBody}>
              <Row label="Shoulder to floor" name="shoulder_To_Floor" value={womenMeasurement.shoulder_To_Floor} onChange={handleWomenChange} />
              <Row label="Bust to waist" name="bust_To_Waist" value={womenMeasurement.bust_To_Waist} onChange={handleWomenChange} />
              <Row label="Waist to hem" name="waist_To_Hem" value={womenMeasurement.waist_To_Hem} onChange={handleWomenChange} />
              <Row label="Back shoulder to blade" name="back_Shoulder_To_Blade" value={womenMeasurement.back_Shoulder_To_Blade} onChange={handleWomenChange} />
              <Row label="Neck to bust point" name="neck_To_Bust_Point" value={womenMeasurement.neck_To_Bust_Point} onChange={handleWomenChange} />
              <Row label="Neck to waist (front)" name="neck_To_Waist_Front" value={womenMeasurement.neck_To_Waist_Front} onChange={handleWomenChange} />
              <Row label="Neck to waist (back)" name="neck_To_Waist_Back" value={womenMeasurement.neck_To_Waist_Back} onChange={handleWomenChange} />
              <Row label="Armhole depth" name="armHole_Depth" value={womenMeasurement.armHole_Depth} onChange={handleWomenChange} />
              <Row label="Crotch depth" name="croth_Depth" value={womenMeasurement.croth_Depth} onChange={handleWomenChange} />
            </View>
          </View>

           <View style={styles.section}>
            <Text style={styles.sectionHeader}>Optional / Reference</Text>
            <View style={styles.sectionBody}>
              <Row label="Height" name="height" value={womenMeasurement.height} onChange={handleWomenChange} />
              <Row label="Back width at bust" name="back_Width_At_Bust" value={womenMeasurement.back_Width_At_Bust} onChange={handleWomenChange} />
              <Row label="Waist to ankle" name="waist_To_Ankle" value={womenMeasurement.waist_To_Ankle} onChange={handleWomenChange} />
              <Row label="Torso length" name="torso_lenght" value={womenMeasurement.torso_lenght} onChange={handleWomenChange} />
              <Row label="Hip depth" name="hip_Depth" value={womenMeasurement.hip_Depth} onChange={handleWomenChange} />
            </View>
          </View>
        </>
      ):(
        // mens measurement form
        <>
          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Male - Upper & Core</Text>
            <View style={styles.sectionBody}>
              <Row label="Head circumference" name="head_Circumference" value={mensMeasurement.head_Circumference} onChange={handleMensChange} />
              <Row label="Neck circumference" name="neck_Circumference" value={mensMeasurement.neck_Circumference} onChange={handleMensChange} />
              <Row label="Top lenght" name="top_length" value={mensMeasurement.top_length} onChange={handleMensChange} />
              <Row label="Shoulder width" name="shoulder_Width" value={mensMeasurement.shoulder_Width} onChange={handleMensChange} />
              <Row label="Shoulder slope" name="shoulder_slope" value={mensMeasurement.shoulder_slope} onChange={handleMensChange} />
              <Row label="Chest circumference" name="chest_Circumference" value={mensMeasurement.chest_Circumference} onChange={handleMensChange} />
              <Row label="Upper chest circumference" name="upper_Chest_Circumference" value={mensMeasurement.upper_Chest_Circumference} onChange={handleMensChange} />
              <Row label="Under chest circumference" name="under_Chest_Circumference" value={mensMeasurement.under_Chest_Circumference} onChange={handleMensChange} />
              <Row label="Back width" name="back_Width" value={mensMeasurement.back_Width} onChange={handleMensChange} />
              <Row label="Front width" name="front_Width" value={mensMeasurement.front_Width} onChange={handleMensChange} />
              <Row label="Stomach circumference" name="stomach_Circumference" value={mensMeasurement.stomach_Circumference} onChange={handleMensChange} />
              <Row label="Waist circumference" name="waist_Circumference" value={mensMeasurement.waist_Circumference} onChange={handleMensChange} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Male - Arms</Text>
            <View style={styles.sectionBody}>
              <Row label="Torso length" name="torso_Length" value={mensMeasurement.torso_Length} onChange={handleMensChange} />
              <Row label="Front torso length" name="front_torso_Length" value={mensMeasurement.front_torso_Length} onChange={handleMensChange} />
              <Row label="Sleeve length" name="sleeve_lenght" value={mensMeasurement.sleeve_lenght} onChange={handleMensChange} />
              <Row label="Upper arm circumference" name="upper_Arm_Circumference" value={mensMeasurement.upper_Arm_Circumference} onChange={handleMensChange} />
              <Row label="Wrist circumference" name="wrist_Circumference" value={mensMeasurement.wrist_Circumference} onChange={handleMensChange} />
              <Row label="Armpit circumference" name="armpit_circumference" value={mensMeasurement.armpit_circumference} onChange={handleMensChange} />
              <Row label="Armhole depth" name="armhole_Depth" value={mensMeasurement.armhole_Depth} onChange={handleMensChange} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Male - Lower body</Text>
            <View style={styles.sectionBody}>
              <Row label="Trouser length" name="trouser_lenght" value={mensMeasurement.trouser_lenght} onChange={handleMensChange} />
              <Row label="Thigh circumference" name="thigh_circumference" value={mensMeasurement.thigh_circumference} onChange={handleMensChange} />
              <Row label="Knee circumference" name="knee_Circumference" value={mensMeasurement.knee_Circumference} onChange={handleMensChange} />
              <Row label="Calf circumference" name="calf_circumference" value={mensMeasurement.calf_circumference} onChange={handleMensChange} />
              <Row label="Ankle circumference" name="ankle_Circumference" value={mensMeasurement.ankle_Circumference} onChange={handleMensChange} />
              <Row label="Inseam" name="inseam" value={mensMeasurement.inseam} onChange={handleMensChange} />
              <Row label="Outseam" name="outseam" value={mensMeasurement.outseam} onChange={handleMensChange} />
              <Row label="Crotch depth" name="crotch_Depth" value={mensMeasurement.crotch_Depth} onChange={handleMensChange} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Male - Agbada</Text>
            <View style={styles.sectionBody}>
              <Row label="Agbada length" name="agbada_Length" value={mensMeasurement.agbada_Length} onChange={handleMensChange} />
              <Row label="Agbada sleeve length" name="agbada_sleeve_Length" value={mensMeasurement.agbada_sleeve_Length} onChange={handleMensChange} />
              <Row label="Agbada back width" name="agbada_Back_Width" value={mensMeasurement.agbada_Back_Width} onChange={handleMensChange} />
            </View>
          </View>
        </>
      )}

       {/* Additional measurement info textarea */}
      <View style={styles.additionalInfoSection}>
        <Text style={styles.additionalInfoLabel}>Additional measurement info</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Add notes, special requests, posture or reference details..."
          value={additionalMeasurementInfo}
          onChangeText={setAdditionalMeasurementInfo}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
          returnKeyType="default"
        />
      </View>

      <TouchableOpacity
        style = {styles.button}
        onPress={addMeasurement}
      >
        <Text style = {styles.buttonText}>Save measurement</Text>
      </TouchableOpacity>
    </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
     backgroundColor: '#f5f5f5',
  },
  imageContainer:{
    alignItems: 'center',
    marginTop:20,
  },
  placeholder:{
    width:140,
    height:140,
    backgroundColor:"#E9EEF3",
    borderRadius:100,
    justifyContent:'center',
    alignItems:'center',
  },
  image:{
    width:140,
    height:140,
    borderRadius:100,
  },
  uploadText:{
    marginTop:5,
    color:"#417BEB",
    fontSize:14
  },
   backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 12,
    marginLeft: 12,
    alignSelf: 'flex-start',
    borderRadius: 8,
    backgroundColor: 'transparent'
  },
   imageAction: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E6E9EE',
  },
  backText: {
    marginLeft: 6,
    fontSize: 15,
    color: '#111'
  },
  clientInfo:{
    marginTop : 25,
    paddingHorizontal:25,
  },
  phoneInputContainer:{
    flexDirection:'row',
    alignItems:'center',
    borderWidth:1,
    borderColor:'#D0D7DE',
    borderRadius:10,
    backgroundColor:'#fff',
    paddingHorizontal:12,
    marginBottom:15,
  },
  input:{
    borderWidth:1,
    borderColor:'#D0D7DE',
    backgroundColor:'#fff',
    padding:12,
    borderRadius:10,
    marginBottom:15,
  },
  phoneInput:{
    flex:1,
    paddingVertical:12,
  },
  dropdown:{
    borderWidth:1,
    borderColor:'#D0D7DE',
    backgroundColor:'#fff',
    padding:12,
    borderRadius:10,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginBottom:15,
  },
  dropdownoptions:{
    backgroundColor:'#fff',
    borderRadius:10,
    marginTop:5,
    borderWidth:1,
    borderColor:'#D0D7DE',
  },
  option:{
    padding:12,
  },
  optionText:{
    fontSize:16,
  },
  section: {
    marginTop: 10,
    paddingHorizontal: 16
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F1724",
    marginBottom: 10
  },
  sectionBody: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    gap: 10
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10
  },
  labelBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E6E9EE",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: "#FAFBFD"
  },
  labelText: {
    color: "#111827",
    fontSize: 14,
    fontWeight: "600"
  },
  formInput: {
    width: 120,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E6E9EE",
    paddingHorizontal: 10,
    backgroundColor: "#F3F4F6",
    textAlign: "right",
    color: "#111827"
  },
  additionalInfoSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  additionalInfoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F1724',
    marginBottom: 8,
  },
  textArea: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E6E9EE',
    borderRadius: 10,
    padding: 12,
    minHeight: 100,
    color: '#111827',
    fontSize: 15,
  },
  button:{
    padding:10,
    marginHorizontal:20,
    borderRadius:8,
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'#417BEB',
    position:'absolute',
    bottom:10,
    left:20,
    right:20,
    marginBottom:30,
    elevation:3,
  },
  buttonText:{
    color:'#fff',
    fontSize:16,
    fontWeight:'600',
  }
})

export default measurement
